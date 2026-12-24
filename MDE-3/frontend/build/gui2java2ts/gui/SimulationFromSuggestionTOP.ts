/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationService } from 'ftdt/SimulationService';
import { Suggestion } from 'ftdt/Suggestion';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SimulationFromSuggestionTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SimulationFromSuggestionTOP.nextId++;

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
            let hash: number = SimulationFromSuggestionTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    /*private*/ _suggestion: Suggestion;

    _suggestionSetExternally: boolean;

    public gui_SimulationFromSuggestion_suggestion_RoutingId: number;

    /*private*/ _daysEntry: string;

    _daysEntrySetExternally: boolean;

    /*private*/ _hoursEntry: string;

    _hoursEntrySetExternally: boolean;

    /*private*/ _minutesEntry: string;

    _minutesEntrySetExternally: boolean;

    /*private*/ _speedEntry: string;

    _speedEntrySetExternally: boolean;

    /*private*/ _intervalEntry: string;

    _intervalEntrySetExternally: boolean;

    /*private*/ _sortingLine01Entry: string;

    _sortingLine01EntrySetExternally: boolean;

    /*private*/ _vacuumGripper02Entry: string;

    _vacuumGripper02EntrySetExternally: boolean;

    /*private*/ _conveyorBelt01Entry: string;

    _conveyorBelt01EntrySetExternally: boolean;

    /*private*/ _vacuumGripper01Entry: string;

    _vacuumGripper01EntrySetExternally: boolean;

    /*private*/ _multiProcessing01Entry: string;

    _multiProcessing01EntrySetExternally: boolean;

    /*private*/ _highBay01Entry: string;

    _highBay01EntrySetExternally: boolean;

    public constructor() {
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._suggestion === undefined) { this._suggestion = null; }
        this._suggestionSetExternally = false;
        if (this.gui_SimulationFromSuggestion_suggestion_RoutingId === undefined) { this.gui_SimulationFromSuggestion_suggestion_RoutingId = null; }
        if (this._daysEntry === undefined) { this._daysEntry = null; }
        this._daysEntrySetExternally = false;
        if (this._hoursEntry === undefined) { this._hoursEntry = null; }
        this._hoursEntrySetExternally = false;
        if (this._minutesEntry === undefined) { this._minutesEntry = null; }
        this._minutesEntrySetExternally = false;
        if (this._speedEntry === undefined) { this._speedEntry = null; }
        this._speedEntrySetExternally = false;
        if (this._intervalEntry === undefined) { this._intervalEntry = null; }
        this._intervalEntrySetExternally = false;
        if (this._sortingLine01Entry === undefined) { this._sortingLine01Entry = null; }
        this._sortingLine01EntrySetExternally = false;
        if (this._vacuumGripper02Entry === undefined) { this._vacuumGripper02Entry = null; }
        this._vacuumGripper02EntrySetExternally = false;
        if (this._conveyorBelt01Entry === undefined) { this._conveyorBelt01Entry = null; }
        this._conveyorBelt01EntrySetExternally = false;
        if (this._vacuumGripper01Entry === undefined) { this._vacuumGripper01Entry = null; }
        this._vacuumGripper01EntrySetExternally = false;
        if (this._multiProcessing01Entry === undefined) { this._multiProcessing01Entry = null; }
        this._multiProcessing01EntrySetExternally = false;
        if (this._highBay01Entry === undefined) { this._highBay01Entry = null; }
        this._highBay01EntrySetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulationService", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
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

    public getSuggestion(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Suggestion {
        return this._suggestion;
    }

    private getSuggestionForAngular__CachedResult: Suggestion = undefined;
    public getSuggestionForAngular__ChangeDetection(): Suggestion {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionForAngular__CachedResult === undefined) {
            this.getSuggestionForAngular__CachedResult = null;
            this.getSuggestionForAngular__update();
        }
        return this.getSuggestionForAngular__CachedResult;
    }

    public getSuggestionForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionForAngular__update' + this.computeHash([]), () => this.getSuggestionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionForAngular__update' + this.computeHash([]), () => this.getSuggestionForAngular__update())
        )).then(__v => this.getSuggestionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Suggestion {
        return __regObsToDomainObj(__regObsToStateVar(this.getSuggestion(__regObsToDomainObj, __regObsToStateVar), "_suggestion"));
    }

    public notifySuggestionObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_suggestion", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        this.getSuggestionForAngular__update();
    }

    public setSuggestion(val: Suggestion) {
        this._suggestionSetExternally = true;
        this._suggestion = val;
        this.notifySuggestionObservers();
    }

    setSuggestionInternal(val: Suggestion) {
        this._suggestion = val;
    }

    public getDaysEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._daysEntry;
    }

    private getDaysEntryForAngular__CachedResult: string = undefined;
    public getDaysEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDaysEntryForAngular__CachedResult === undefined) {
            this.getDaysEntryForAngular__CachedResult = null;
            this.getDaysEntryForAngular__update();
        }
        return this.getDaysEntryForAngular__CachedResult;
    }

    public getDaysEntryForAngular__update(): void {
        
        Promise.resolve(this.getDaysEntryForAngular(
            this.createDomainObserverRegisterFunction('getDaysEntryForAngular__update' + this.computeHash([]), () => this.getDaysEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDaysEntryForAngular__update' + this.computeHash([]), () => this.getDaysEntryForAngular__update())
        )).then(__v => this.getDaysEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDaysEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDaysEntry(__regObsToDomainObj, __regObsToStateVar), "_daysEntry");
    }

    public notifyDaysEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_daysEntry", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        this.getDaysEntryForAngular__update();
    }

    public setDaysEntry(val: string) {
        this._daysEntrySetExternally = true;
        this._daysEntry = val;
        this.notifyDaysEntryObservers();
    }

    setDaysEntryInternal(val: string) {
        this._daysEntry = val;
    }

    public getHoursEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._hoursEntry;
    }

    private getHoursEntryForAngular__CachedResult: string = undefined;
    public getHoursEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursEntryForAngular__CachedResult === undefined) {
            this.getHoursEntryForAngular__CachedResult = null;
            this.getHoursEntryForAngular__update();
        }
        return this.getHoursEntryForAngular__CachedResult;
    }

    public getHoursEntryForAngular__update(): void {
        
        Promise.resolve(this.getHoursEntryForAngular(
            this.createDomainObserverRegisterFunction('getHoursEntryForAngular__update' + this.computeHash([]), () => this.getHoursEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursEntryForAngular__update' + this.computeHash([]), () => this.getHoursEntryForAngular__update())
        )).then(__v => this.getHoursEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getHoursEntry(__regObsToDomainObj, __regObsToStateVar), "_hoursEntry");
    }

    public notifyHoursEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_hoursEntry", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        this.getHoursEntryForAngular__update();
    }

    public setHoursEntry(val: string) {
        this._hoursEntrySetExternally = true;
        this._hoursEntry = val;
        this.notifyHoursEntryObservers();
    }

    setHoursEntryInternal(val: string) {
        this._hoursEntry = val;
    }

    public getMinutesEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._minutesEntry;
    }

    private getMinutesEntryForAngular__CachedResult: string = undefined;
    public getMinutesEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMinutesEntryForAngular__CachedResult === undefined) {
            this.getMinutesEntryForAngular__CachedResult = null;
            this.getMinutesEntryForAngular__update();
        }
        return this.getMinutesEntryForAngular__CachedResult;
    }

    public getMinutesEntryForAngular__update(): void {
        
        Promise.resolve(this.getMinutesEntryForAngular(
            this.createDomainObserverRegisterFunction('getMinutesEntryForAngular__update' + this.computeHash([]), () => this.getMinutesEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMinutesEntryForAngular__update' + this.computeHash([]), () => this.getMinutesEntryForAngular__update())
        )).then(__v => this.getMinutesEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMinutesEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMinutesEntry(__regObsToDomainObj, __regObsToStateVar), "_minutesEntry");
    }

    public notifyMinutesEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_minutesEntry", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        this.getMinutesEntryForAngular__update();
    }

    public setMinutesEntry(val: string) {
        this._minutesEntrySetExternally = true;
        this._minutesEntry = val;
        this.notifyMinutesEntryObservers();
    }

    setMinutesEntryInternal(val: string) {
        this._minutesEntry = val;
    }

    public getSpeedEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._speedEntry;
    }

    private getSpeedEntryForAngular__CachedResult: string = undefined;
    public getSpeedEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedEntryForAngular__CachedResult === undefined) {
            this.getSpeedEntryForAngular__CachedResult = null;
            this.getSpeedEntryForAngular__update();
        }
        return this.getSpeedEntryForAngular__CachedResult;
    }

    public getSpeedEntryForAngular__update(): void {
        
        Promise.resolve(this.getSpeedEntryForAngular(
            this.createDomainObserverRegisterFunction('getSpeedEntryForAngular__update' + this.computeHash([]), () => this.getSpeedEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedEntryForAngular__update' + this.computeHash([]), () => this.getSpeedEntryForAngular__update())
        )).then(__v => this.getSpeedEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSpeedEntry(__regObsToDomainObj, __regObsToStateVar), "_speedEntry");
    }

    public notifySpeedEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_speedEntry", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        this.getSpeedEntryForAngular__update();
    }

    public setSpeedEntry(val: string) {
        this._speedEntrySetExternally = true;
        this._speedEntry = val;
        this.notifySpeedEntryObservers();
    }

    setSpeedEntryInternal(val: string) {
        this._speedEntry = val;
    }

    public getIntervalEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._intervalEntry;
    }

    private getIntervalEntryForAngular__CachedResult: string = undefined;
    public getIntervalEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalEntryForAngular__CachedResult === undefined) {
            this.getIntervalEntryForAngular__CachedResult = null;
            this.getIntervalEntryForAngular__update();
        }
        return this.getIntervalEntryForAngular__CachedResult;
    }

    public getIntervalEntryForAngular__update(): void {
        
        Promise.resolve(this.getIntervalEntryForAngular(
            this.createDomainObserverRegisterFunction('getIntervalEntryForAngular__update' + this.computeHash([]), () => this.getIntervalEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalEntryForAngular__update' + this.computeHash([]), () => this.getIntervalEntryForAngular__update())
        )).then(__v => this.getIntervalEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getIntervalEntry(__regObsToDomainObj, __regObsToStateVar), "_intervalEntry");
    }

    public notifyIntervalEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_intervalEntry", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        this.getIntervalEntryForAngular__update();
    }

    public setIntervalEntry(val: string) {
        this._intervalEntrySetExternally = true;
        this._intervalEntry = val;
        this.notifyIntervalEntryObservers();
    }

    setIntervalEntryInternal(val: string) {
        this._intervalEntry = val;
    }

    public getSortingLine01Entry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._sortingLine01Entry;
    }

    private getSortingLine01EntryForAngular__CachedResult: string = undefined;
    public getSortingLine01EntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLine01EntryForAngular__CachedResult === undefined) {
            this.getSortingLine01EntryForAngular__CachedResult = null;
            this.getSortingLine01EntryForAngular__update();
        }
        return this.getSortingLine01EntryForAngular__CachedResult;
    }

    public getSortingLine01EntryForAngular__update(): void {
        
        Promise.resolve(this.getSortingLine01EntryForAngular(
            this.createDomainObserverRegisterFunction('getSortingLine01EntryForAngular__update' + this.computeHash([]), () => this.getSortingLine01EntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLine01EntryForAngular__update' + this.computeHash([]), () => this.getSortingLine01EntryForAngular__update())
        )).then(__v => this.getSortingLine01EntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLine01EntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSortingLine01Entry(__regObsToDomainObj, __regObsToStateVar), "_sortingLine01Entry");
    }

    public notifySortingLine01EntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_sortingLine01Entry", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        this.getSortingLine01EntryForAngular__update();
    }

    public setSortingLine01Entry(val: string) {
        this._sortingLine01EntrySetExternally = true;
        this._sortingLine01Entry = val;
        this.notifySortingLine01EntryObservers();
    }

    setSortingLine01EntryInternal(val: string) {
        this._sortingLine01Entry = val;
    }

    public getVacuumGripper02Entry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._vacuumGripper02Entry;
    }

    private getVacuumGripper02EntryForAngular__CachedResult: string = undefined;
    public getVacuumGripper02EntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper02EntryForAngular__CachedResult === undefined) {
            this.getVacuumGripper02EntryForAngular__CachedResult = null;
            this.getVacuumGripper02EntryForAngular__update();
        }
        return this.getVacuumGripper02EntryForAngular__CachedResult;
    }

    public getVacuumGripper02EntryForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper02EntryForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper02EntryForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02EntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper02EntryForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02EntryForAngular__update())
        )).then(__v => this.getVacuumGripper02EntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper02EntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getVacuumGripper02Entry(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper02Entry");
    }

    public notifyVacuumGripper02EntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripper02Entry", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        this.getVacuumGripper02EntryForAngular__update();
    }

    public setVacuumGripper02Entry(val: string) {
        this._vacuumGripper02EntrySetExternally = true;
        this._vacuumGripper02Entry = val;
        this.notifyVacuumGripper02EntryObservers();
    }

    setVacuumGripper02EntryInternal(val: string) {
        this._vacuumGripper02Entry = val;
    }

    public getConveyorBelt01Entry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._conveyorBelt01Entry;
    }

    private getConveyorBelt01EntryForAngular__CachedResult: string = undefined;
    public getConveyorBelt01EntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBelt01EntryForAngular__CachedResult === undefined) {
            this.getConveyorBelt01EntryForAngular__CachedResult = null;
            this.getConveyorBelt01EntryForAngular__update();
        }
        return this.getConveyorBelt01EntryForAngular__CachedResult;
    }

    public getConveyorBelt01EntryForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBelt01EntryForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBelt01EntryForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01EntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBelt01EntryForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01EntryForAngular__update())
        )).then(__v => this.getConveyorBelt01EntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBelt01EntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getConveyorBelt01Entry(__regObsToDomainObj, __regObsToStateVar), "_conveyorBelt01Entry");
    }

    public notifyConveyorBelt01EntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_conveyorBelt01Entry", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        this.getConveyorBelt01EntryForAngular__update();
    }

    public setConveyorBelt01Entry(val: string) {
        this._conveyorBelt01EntrySetExternally = true;
        this._conveyorBelt01Entry = val;
        this.notifyConveyorBelt01EntryObservers();
    }

    setConveyorBelt01EntryInternal(val: string) {
        this._conveyorBelt01Entry = val;
    }

    public getVacuumGripper01Entry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._vacuumGripper01Entry;
    }

    private getVacuumGripper01EntryForAngular__CachedResult: string = undefined;
    public getVacuumGripper01EntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper01EntryForAngular__CachedResult === undefined) {
            this.getVacuumGripper01EntryForAngular__CachedResult = null;
            this.getVacuumGripper01EntryForAngular__update();
        }
        return this.getVacuumGripper01EntryForAngular__CachedResult;
    }

    public getVacuumGripper01EntryForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper01EntryForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper01EntryForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01EntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper01EntryForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01EntryForAngular__update())
        )).then(__v => this.getVacuumGripper01EntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper01EntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getVacuumGripper01Entry(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper01Entry");
    }

    public notifyVacuumGripper01EntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripper01Entry", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        this.getVacuumGripper01EntryForAngular__update();
    }

    public setVacuumGripper01Entry(val: string) {
        this._vacuumGripper01EntrySetExternally = true;
        this._vacuumGripper01Entry = val;
        this.notifyVacuumGripper01EntryObservers();
    }

    setVacuumGripper01EntryInternal(val: string) {
        this._vacuumGripper01Entry = val;
    }

    public getMultiProcessing01Entry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._multiProcessing01Entry;
    }

    private getMultiProcessing01EntryForAngular__CachedResult: string = undefined;
    public getMultiProcessing01EntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessing01EntryForAngular__CachedResult === undefined) {
            this.getMultiProcessing01EntryForAngular__CachedResult = null;
            this.getMultiProcessing01EntryForAngular__update();
        }
        return this.getMultiProcessing01EntryForAngular__CachedResult;
    }

    public getMultiProcessing01EntryForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessing01EntryForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessing01EntryForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01EntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessing01EntryForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01EntryForAngular__update())
        )).then(__v => this.getMultiProcessing01EntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessing01EntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMultiProcessing01Entry(__regObsToDomainObj, __regObsToStateVar), "_multiProcessing01Entry");
    }

    public notifyMultiProcessing01EntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_multiProcessing01Entry", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        this.getMultiProcessing01EntryForAngular__update();
    }

    public setMultiProcessing01Entry(val: string) {
        this._multiProcessing01EntrySetExternally = true;
        this._multiProcessing01Entry = val;
        this.notifyMultiProcessing01EntryObservers();
    }

    setMultiProcessing01EntryInternal(val: string) {
        this._multiProcessing01Entry = val;
    }

    public getHighBay01Entry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._highBay01Entry;
    }

    private getHighBay01EntryForAngular__CachedResult: string = undefined;
    public getHighBay01EntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBay01EntryForAngular__CachedResult === undefined) {
            this.getHighBay01EntryForAngular__CachedResult = null;
            this.getHighBay01EntryForAngular__update();
        }
        return this.getHighBay01EntryForAngular__CachedResult;
    }

    public getHighBay01EntryForAngular__update(): void {
        
        Promise.resolve(this.getHighBay01EntryForAngular(
            this.createDomainObserverRegisterFunction('getHighBay01EntryForAngular__update' + this.computeHash([]), () => this.getHighBay01EntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBay01EntryForAngular__update' + this.computeHash([]), () => this.getHighBay01EntryForAngular__update())
        )).then(__v => this.getHighBay01EntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBay01EntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getHighBay01Entry(__regObsToDomainObj, __regObsToStateVar), "_highBay01Entry");
    }

    public notifyHighBay01EntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_highBay01Entry", "gui.SimulationFromSuggestion" + this.uniqueIdentifier);
        this.getHighBay01EntryForAngular__update();
    }

    public setHighBay01Entry(val: string) {
        this._highBay01EntrySetExternally = true;
        this._highBay01Entry = val;
        this.notifyHighBay01EntryObservers();
    }

    setHighBay01EntryInternal(val: string) {
        this._highBay01Entry = val;
    }

    public getTitleTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation with suggested values";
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

    public getSuggestionText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getSuggestionTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getSuggestionText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSuggestionTextValueForAngular__CachedResult: string = undefined;
    public getSuggestionTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionTextValueForAngular__CachedResult === undefined) {
            this.getSuggestionTextValueForAngular__CachedResult = null;
            this.getSuggestionTextValueForAngular__update();
        }
        return this.getSuggestionTextValueForAngular__CachedResult;
    }

    public getSuggestionTextValueForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionTextValueForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionTextValueForAngular__update' + this.computeHash([]), () => this.getSuggestionTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionTextValueForAngular__update' + this.computeHash([]), () => this.getSuggestionTextValueForAngular__update())
        )).then(__v => this.getSuggestionTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getParameterFormDaysEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDaysEntry(__regObsToDomainObj, __regObsToStateVar), "_daysEntry");
        return val_$;
    }

    private getParameterFormDaysEntryForAngular__CachedResult: string = undefined;
    public getParameterFormDaysEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormDaysEntryForAngular__CachedResult === undefined) {
            this.getParameterFormDaysEntryForAngular__CachedResult = null;
            this.getParameterFormDaysEntryForAngular__update();
        }
        return this.getParameterFormDaysEntryForAngular__CachedResult;
    }

    public getParameterFormDaysEntryForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormDaysEntryForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormDaysEntryForAngular__update' + this.computeHash([]), () => this.getParameterFormDaysEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormDaysEntryForAngular__update' + this.computeHash([]), () => this.getParameterFormDaysEntryForAngular__update())
        )).then(__v => this.getParameterFormDaysEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormDaysEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormDaysEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormDaysEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormDaysEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormDaysEntry(conv_val_$);
        this.setDaysEntry(val_$);
    }

    public getParameterFormHoursEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getHoursEntry(__regObsToDomainObj, __regObsToStateVar), "_hoursEntry");
        return val_$;
    }

    private getParameterFormHoursEntryForAngular__CachedResult: string = undefined;
    public getParameterFormHoursEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormHoursEntryForAngular__CachedResult === undefined) {
            this.getParameterFormHoursEntryForAngular__CachedResult = null;
            this.getParameterFormHoursEntryForAngular__update();
        }
        return this.getParameterFormHoursEntryForAngular__CachedResult;
    }

    public getParameterFormHoursEntryForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormHoursEntryForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormHoursEntryForAngular__update' + this.computeHash([]), () => this.getParameterFormHoursEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormHoursEntryForAngular__update' + this.computeHash([]), () => this.getParameterFormHoursEntryForAngular__update())
        )).then(__v => this.getParameterFormHoursEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormHoursEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormHoursEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormHoursEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormHoursEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormHoursEntry(conv_val_$);
        this.setHoursEntry(val_$);
    }

    public getParameterFormMinutesEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMinutesEntry(__regObsToDomainObj, __regObsToStateVar), "_minutesEntry");
        return val_$;
    }

    private getParameterFormMinutesEntryForAngular__CachedResult: string = undefined;
    public getParameterFormMinutesEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormMinutesEntryForAngular__CachedResult === undefined) {
            this.getParameterFormMinutesEntryForAngular__CachedResult = null;
            this.getParameterFormMinutesEntryForAngular__update();
        }
        return this.getParameterFormMinutesEntryForAngular__CachedResult;
    }

    public getParameterFormMinutesEntryForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormMinutesEntryForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormMinutesEntryForAngular__update' + this.computeHash([]), () => this.getParameterFormMinutesEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormMinutesEntryForAngular__update' + this.computeHash([]), () => this.getParameterFormMinutesEntryForAngular__update())
        )).then(__v => this.getParameterFormMinutesEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormMinutesEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormMinutesEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormMinutesEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormMinutesEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormMinutesEntry(conv_val_$);
        this.setMinutesEntry(val_$);
    }

    public getParameterFormSpeedEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSpeedEntry(__regObsToDomainObj, __regObsToStateVar), "_speedEntry");
        return val_$;
    }

    private getParameterFormSpeedEntryForAngular__CachedResult: string = undefined;
    public getParameterFormSpeedEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormSpeedEntryForAngular__CachedResult === undefined) {
            this.getParameterFormSpeedEntryForAngular__CachedResult = null;
            this.getParameterFormSpeedEntryForAngular__update();
        }
        return this.getParameterFormSpeedEntryForAngular__CachedResult;
    }

    public getParameterFormSpeedEntryForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormSpeedEntryForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormSpeedEntryForAngular__update' + this.computeHash([]), () => this.getParameterFormSpeedEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormSpeedEntryForAngular__update' + this.computeHash([]), () => this.getParameterFormSpeedEntryForAngular__update())
        )).then(__v => this.getParameterFormSpeedEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormSpeedEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormSpeedEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormSpeedEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormSpeedEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormSpeedEntry(conv_val_$);
        this.setSpeedEntry(val_$);
    }

    public getParameterFormIntervalEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getIntervalEntry(__regObsToDomainObj, __regObsToStateVar), "_intervalEntry");
        return val_$;
    }

    private getParameterFormIntervalEntryForAngular__CachedResult: string = undefined;
    public getParameterFormIntervalEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormIntervalEntryForAngular__CachedResult === undefined) {
            this.getParameterFormIntervalEntryForAngular__CachedResult = null;
            this.getParameterFormIntervalEntryForAngular__update();
        }
        return this.getParameterFormIntervalEntryForAngular__CachedResult;
    }

    public getParameterFormIntervalEntryForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormIntervalEntryForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormIntervalEntryForAngular__update' + this.computeHash([]), () => this.getParameterFormIntervalEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormIntervalEntryForAngular__update' + this.computeHash([]), () => this.getParameterFormIntervalEntryForAngular__update())
        )).then(__v => this.getParameterFormIntervalEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormIntervalEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormIntervalEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormIntervalEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormIntervalEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormIntervalEntry(conv_val_$);
        this.setIntervalEntry(val_$);
    }

    public getParameterFormSortingLine01Entry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSortingLine01Entry(__regObsToDomainObj, __regObsToStateVar), "_sortingLine01Entry");
        return val_$;
    }

    private getParameterFormSortingLine01EntryForAngular__CachedResult: string = undefined;
    public getParameterFormSortingLine01EntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormSortingLine01EntryForAngular__CachedResult === undefined) {
            this.getParameterFormSortingLine01EntryForAngular__CachedResult = null;
            this.getParameterFormSortingLine01EntryForAngular__update();
        }
        return this.getParameterFormSortingLine01EntryForAngular__CachedResult;
    }

    public getParameterFormSortingLine01EntryForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormSortingLine01EntryForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormSortingLine01EntryForAngular__update' + this.computeHash([]), () => this.getParameterFormSortingLine01EntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormSortingLine01EntryForAngular__update' + this.computeHash([]), () => this.getParameterFormSortingLine01EntryForAngular__update())
        )).then(__v => this.getParameterFormSortingLine01EntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormSortingLine01EntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormSortingLine01Entry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormSortingLine01Entry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormSortingLine01Entry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormSortingLine01Entry(conv_val_$);
        this.setSortingLine01Entry(val_$);
    }

    public getParameterFormVacuumGripper02Entry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getVacuumGripper02Entry(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper02Entry");
        return val_$;
    }

    private getParameterFormVacuumGripper02EntryForAngular__CachedResult: string = undefined;
    public getParameterFormVacuumGripper02EntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormVacuumGripper02EntryForAngular__CachedResult === undefined) {
            this.getParameterFormVacuumGripper02EntryForAngular__CachedResult = null;
            this.getParameterFormVacuumGripper02EntryForAngular__update();
        }
        return this.getParameterFormVacuumGripper02EntryForAngular__CachedResult;
    }

    public getParameterFormVacuumGripper02EntryForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormVacuumGripper02EntryForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormVacuumGripper02EntryForAngular__update' + this.computeHash([]), () => this.getParameterFormVacuumGripper02EntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormVacuumGripper02EntryForAngular__update' + this.computeHash([]), () => this.getParameterFormVacuumGripper02EntryForAngular__update())
        )).then(__v => this.getParameterFormVacuumGripper02EntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormVacuumGripper02EntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormVacuumGripper02Entry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormVacuumGripper02Entry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormVacuumGripper02Entry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormVacuumGripper02Entry(conv_val_$);
        this.setVacuumGripper02Entry(val_$);
    }

    public getParameterFormConveyorBelt01Entry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getConveyorBelt01Entry(__regObsToDomainObj, __regObsToStateVar), "_conveyorBelt01Entry");
        return val_$;
    }

    private getParameterFormConveyorBelt01EntryForAngular__CachedResult: string = undefined;
    public getParameterFormConveyorBelt01EntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormConveyorBelt01EntryForAngular__CachedResult === undefined) {
            this.getParameterFormConveyorBelt01EntryForAngular__CachedResult = null;
            this.getParameterFormConveyorBelt01EntryForAngular__update();
        }
        return this.getParameterFormConveyorBelt01EntryForAngular__CachedResult;
    }

    public getParameterFormConveyorBelt01EntryForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormConveyorBelt01EntryForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormConveyorBelt01EntryForAngular__update' + this.computeHash([]), () => this.getParameterFormConveyorBelt01EntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormConveyorBelt01EntryForAngular__update' + this.computeHash([]), () => this.getParameterFormConveyorBelt01EntryForAngular__update())
        )).then(__v => this.getParameterFormConveyorBelt01EntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormConveyorBelt01EntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormConveyorBelt01Entry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormConveyorBelt01Entry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormConveyorBelt01Entry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormConveyorBelt01Entry(conv_val_$);
        this.setConveyorBelt01Entry(val_$);
    }

    public getParameterFormVacuumGripper01Entry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getVacuumGripper01Entry(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper01Entry");
        return val_$;
    }

    private getParameterFormVacuumGripper01EntryForAngular__CachedResult: string = undefined;
    public getParameterFormVacuumGripper01EntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormVacuumGripper01EntryForAngular__CachedResult === undefined) {
            this.getParameterFormVacuumGripper01EntryForAngular__CachedResult = null;
            this.getParameterFormVacuumGripper01EntryForAngular__update();
        }
        return this.getParameterFormVacuumGripper01EntryForAngular__CachedResult;
    }

    public getParameterFormVacuumGripper01EntryForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormVacuumGripper01EntryForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormVacuumGripper01EntryForAngular__update' + this.computeHash([]), () => this.getParameterFormVacuumGripper01EntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormVacuumGripper01EntryForAngular__update' + this.computeHash([]), () => this.getParameterFormVacuumGripper01EntryForAngular__update())
        )).then(__v => this.getParameterFormVacuumGripper01EntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormVacuumGripper01EntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormVacuumGripper01Entry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormVacuumGripper01Entry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormVacuumGripper01Entry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormVacuumGripper01Entry(conv_val_$);
        this.setVacuumGripper01Entry(val_$);
    }

    public getParameterFormMultiProcessing01Entry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMultiProcessing01Entry(__regObsToDomainObj, __regObsToStateVar), "_multiProcessing01Entry");
        return val_$;
    }

    private getParameterFormMultiProcessing01EntryForAngular__CachedResult: string = undefined;
    public getParameterFormMultiProcessing01EntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormMultiProcessing01EntryForAngular__CachedResult === undefined) {
            this.getParameterFormMultiProcessing01EntryForAngular__CachedResult = null;
            this.getParameterFormMultiProcessing01EntryForAngular__update();
        }
        return this.getParameterFormMultiProcessing01EntryForAngular__CachedResult;
    }

    public getParameterFormMultiProcessing01EntryForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormMultiProcessing01EntryForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormMultiProcessing01EntryForAngular__update' + this.computeHash([]), () => this.getParameterFormMultiProcessing01EntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormMultiProcessing01EntryForAngular__update' + this.computeHash([]), () => this.getParameterFormMultiProcessing01EntryForAngular__update())
        )).then(__v => this.getParameterFormMultiProcessing01EntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormMultiProcessing01EntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormMultiProcessing01Entry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormMultiProcessing01Entry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormMultiProcessing01Entry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormMultiProcessing01Entry(conv_val_$);
        this.setMultiProcessing01Entry(val_$);
    }

    public getParameterFormHighBay01Entry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getHighBay01Entry(__regObsToDomainObj, __regObsToStateVar), "_highBay01Entry");
        return val_$;
    }

    private getParameterFormHighBay01EntryForAngular__CachedResult: string = undefined;
    public getParameterFormHighBay01EntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormHighBay01EntryForAngular__CachedResult === undefined) {
            this.getParameterFormHighBay01EntryForAngular__CachedResult = null;
            this.getParameterFormHighBay01EntryForAngular__update();
        }
        return this.getParameterFormHighBay01EntryForAngular__CachedResult;
    }

    public getParameterFormHighBay01EntryForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormHighBay01EntryForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormHighBay01EntryForAngular__update' + this.computeHash([]), () => this.getParameterFormHighBay01EntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormHighBay01EntryForAngular__update' + this.computeHash([]), () => this.getParameterFormHighBay01EntryForAngular__update())
        )).then(__v => this.getParameterFormHighBay01EntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormHighBay01EntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormHighBay01Entry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormHighBay01Entry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormHighBay01Entry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormHighBay01Entry(conv_val_$);
        this.setHighBay01Entry(val_$);
    }

    public isStartDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public async startRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getStartButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start run";
        return val_$;
    }

    private getStartButtonLabelForAngular__CachedResult: string = undefined;
    public getStartButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartButtonLabelForAngular__CachedResult === undefined) {
            this.getStartButtonLabelForAngular__CachedResult = null;
            this.getStartButtonLabelForAngular__update();
        }
        return this.getStartButtonLabelForAngular__CachedResult;
    }

    public getStartButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getStartButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getStartButtonLabelForAngular__update' + this.computeHash([]), () => this.getStartButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartButtonLabelForAngular__update' + this.computeHash([]), () => this.getStartButtonLabelForAngular__update())
        )).then(__v => this.getStartButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStartButtonDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = this.isStartDisabled(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStartButtonDisabledForAngular__CachedResult: boolean = undefined;
    public getStartButtonDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartButtonDisabledForAngular__CachedResult === undefined) {
            this.getStartButtonDisabledForAngular__CachedResult = null;
            this.getStartButtonDisabledForAngular__update();
        }
        return this.getStartButtonDisabledForAngular__CachedResult;
    }

    public getStartButtonDisabledForAngular__update(): void {
        
        Promise.resolve(this.getStartButtonDisabledForAngular(
            this.createDomainObserverRegisterFunction('getStartButtonDisabledForAngular__update' + this.computeHash([]), () => this.getStartButtonDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartButtonDisabledForAngular__update' + this.computeHash([]), () => this.getStartButtonDisabledForAngular__update())
        )).then(__v => this.getStartButtonDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartButtonDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getStartButtonDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public async startButtonLeftClick(event_$: void) {
        if (await this.startRun() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.startRun()));
        }
    }

    public isStopDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public async stopRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getStopButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Stop run";
        return val_$;
    }

    private getStopButtonLabelForAngular__CachedResult: string = undefined;
    public getStopButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStopButtonLabelForAngular__CachedResult === undefined) {
            this.getStopButtonLabelForAngular__CachedResult = null;
            this.getStopButtonLabelForAngular__update();
        }
        return this.getStopButtonLabelForAngular__CachedResult;
    }

    public getStopButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getStopButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getStopButtonLabelForAngular__update' + this.computeHash([]), () => this.getStopButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStopButtonLabelForAngular__update' + this.computeHash([]), () => this.getStopButtonLabelForAngular__update())
        )).then(__v => this.getStopButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStopButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStopButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStopButtonDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = this.isStopDisabled(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStopButtonDisabledForAngular__CachedResult: boolean = undefined;
    public getStopButtonDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStopButtonDisabledForAngular__CachedResult === undefined) {
            this.getStopButtonDisabledForAngular__CachedResult = null;
            this.getStopButtonDisabledForAngular__update();
        }
        return this.getStopButtonDisabledForAngular__CachedResult;
    }

    public getStopButtonDisabledForAngular__update(): void {
        
        Promise.resolve(this.getStopButtonDisabledForAngular(
            this.createDomainObserverRegisterFunction('getStopButtonDisabledForAngular__update' + this.computeHash([]), () => this.getStopButtonDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStopButtonDisabledForAngular__update' + this.computeHash([]), () => this.getStopButtonDisabledForAngular__update())
        )).then(__v => this.getStopButtonDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStopButtonDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getStopButtonDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public async stopButtonLeftClick(event_$: void) {
        if (await this.stopRun() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.stopRun()));
        }
    }

    public getButtonRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getButtonRowHeightForAngular__CachedResult: string = undefined;
    public getButtonRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getButtonRowHeightForAngular__CachedResult === undefined) {
            this.getButtonRowHeightForAngular__CachedResult = null;
            this.getButtonRowHeightForAngular__update();
        }
        return this.getButtonRowHeightForAngular__CachedResult;
    }

    public getButtonRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getButtonRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getButtonRowHeightForAngular__update' + this.computeHash([]), () => this.getButtonRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getButtonRowHeightForAngular__update' + this.computeHash([]), () => this.getButtonRowHeightForAngular__update())
        )).then(__v => this.getButtonRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getButtonRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getButtonRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getRunTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getRunText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRunTextValueForAngular__CachedResult: string = undefined;
    public getRunTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunTextValueForAngular__CachedResult === undefined) {
            this.getRunTextValueForAngular__CachedResult = null;
            this.getRunTextValueForAngular__update();
        }
        return this.getRunTextValueForAngular__CachedResult;
    }

    public getRunTextValueForAngular__update(): void {
        
        Promise.resolve(this.getRunTextValueForAngular(
            this.createDomainObserverRegisterFunction('getRunTextValueForAngular__update' + this.computeHash([]), () => this.getRunTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunTextValueForAngular__update' + this.computeHash([]), () => this.getRunTextValueForAngular__update())
        )).then(__v => this.getRunTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public isRunActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getPageProgressSimulationService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        if (false){
            return null;
        }
        const val_$: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        return val_$;
    }

    private getPageProgressSimulationServiceForAngular__CachedResult: SimulationService = undefined;
    public getPageProgressSimulationServiceForAngular__ChangeDetection(): SimulationService {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageProgressSimulationServiceForAngular__CachedResult === undefined) {
            this.getPageProgressSimulationServiceForAngular__CachedResult = null;
            this.getPageProgressSimulationServiceForAngular__update();
        }
        return this.getPageProgressSimulationServiceForAngular__CachedResult;
    }

    public getPageProgressSimulationServiceForAngular__update(): void {
        
        Promise.resolve(this.getPageProgressSimulationServiceForAngular(
            this.createDomainObserverRegisterFunction('getPageProgressSimulationServiceForAngular__update' + this.computeHash([]), () => this.getPageProgressSimulationServiceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageProgressSimulationServiceForAngular__update' + this.computeHash([]), () => this.getPageProgressSimulationServiceForAngular__update())
        )).then(__v => this.getPageProgressSimulationServiceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageProgressSimulationServiceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return __regObsToDomainObj(this.getPageProgressSimulationService(__regObsToDomainObj, __regObsToStateVar));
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

    public getProgressAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getProgressAreaHeightForAngular__CachedResult: string = undefined;
    public getProgressAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProgressAreaHeightForAngular__CachedResult === undefined) {
            this.getProgressAreaHeightForAngular__CachedResult = null;
            this.getProgressAreaHeightForAngular__update();
        }
        return this.getProgressAreaHeightForAngular__CachedResult;
    }

    public getProgressAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getProgressAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getProgressAreaHeightForAngular__update' + this.computeHash([]), () => this.getProgressAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProgressAreaHeightForAngular__update' + this.computeHash([]), () => this.getProgressAreaHeightForAngular__update())
        )).then(__v => this.getProgressAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProgressAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProgressAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStatusText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getStatusTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getStatusText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStatusTextValueForAngular__CachedResult: string = undefined;
    public getStatusTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusTextValueForAngular__CachedResult === undefined) {
            this.getStatusTextValueForAngular__CachedResult = null;
            this.getStatusTextValueForAngular__update();
        }
        return this.getStatusTextValueForAngular__CachedResult;
    }

    public getStatusTextValueForAngular__update(): void {
        
        Promise.resolve(this.getStatusTextValueForAngular(
            this.createDomainObserverRegisterFunction('getStatusTextValueForAngular__update' + this.computeHash([]), () => this.getStatusTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatusTextValueForAngular__update' + this.computeHash([]), () => this.getStatusTextValueForAngular__update())
        )).then(__v => this.getStatusTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatusTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatusTextValue(__regObsToDomainObj, __regObsToStateVar);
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

    initHighBay01Entry() {
        if (!this._highBay01EntrySetExternally){
            this.setHighBay01Entry("1.0");
        }
    }

    initMultiProcessing01Entry() {
        if (!this._multiProcessing01EntrySetExternally){
            this.setMultiProcessing01Entry("1.0");
        }
        this.initHighBay01Entry();
    }

    initVacuumGripper01Entry() {
        if (!this._vacuumGripper01EntrySetExternally){
            this.setVacuumGripper01Entry("1.0");
        }
        this.initMultiProcessing01Entry();
    }

    initConveyorBelt01Entry() {
        if (!this._conveyorBelt01EntrySetExternally){
            this.setConveyorBelt01Entry("1.0");
        }
        this.initVacuumGripper01Entry();
    }

    initVacuumGripper02Entry() {
        if (!this._vacuumGripper02EntrySetExternally){
            this.setVacuumGripper02Entry("1.0");
        }
        this.initConveyorBelt01Entry();
    }

    initSortingLine01Entry() {
        if (!this._sortingLine01EntrySetExternally){
            this.setSortingLine01Entry("1.0");
        }
        this.initVacuumGripper02Entry();
    }

    initIntervalEntry() {
        if (!this._intervalEntrySetExternally){
            this.setIntervalEntry("1.0");
        }
        this.initSortingLine01Entry();
    }

    initSpeedEntry() {
        if (!this._speedEntrySetExternally){
            this.setSpeedEntry("2");
        }
        this.initIntervalEntry();
    }

    initMinutesEntry() {
        if (!this._minutesEntrySetExternally){
            this.setMinutesEntry("30");
        }
        this.initSpeedEntry();
    }

    initHoursEntry() {
        if (!this._hoursEntrySetExternally){
            this.setHoursEntry("2");
        }
        this.initMinutesEntry();
    }

    initDaysEntry() {
        if (!this._daysEntrySetExternally){
            this.setDaysEntry("0");
        }
        this.initHoursEntry();
    }

    async initSuggestion() {
        if (!this._suggestionSetExternally){
            if (this.gui_SimulationFromSuggestion_suggestion_RoutingId != null){
                this.setSuggestionInternal((await FtdtManager.getSuggestionSure(this.gui_SimulationFromSuggestion_suggestion_RoutingId)));
            } else {
                this.setSuggestionInternal((await FtdtManager.suggestionBuilder()));
            }
        }
        this.initDaysEntry();
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initSuggestion();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSimulationService();
    }

    public destroy() {
    }
}
SimulationFromSuggestionTOP["__class"] = "gui.SimulationFromSuggestionTOP";



