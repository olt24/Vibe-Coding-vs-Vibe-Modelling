/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SimulationParameterFormTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SimulationParameterFormTOP.nextId++;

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
            let hash: number = SimulationParameterFormTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.SimulationParameterForm" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.SimulationParameterForm" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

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
        
        ComponentObserverManager.callStateVariableObserver("_daysEntry", "gui.SimulationParameterForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_hoursEntry", "gui.SimulationParameterForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_minutesEntry", "gui.SimulationParameterForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_speedEntry", "gui.SimulationParameterForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_intervalEntry", "gui.SimulationParameterForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_sortingLine01Entry", "gui.SimulationParameterForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripper02Entry", "gui.SimulationParameterForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_conveyorBelt01Entry", "gui.SimulationParameterForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripper01Entry", "gui.SimulationParameterForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_multiProcessing01Entry", "gui.SimulationParameterForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_highBay01Entry", "gui.SimulationParameterForm" + this.uniqueIdentifier);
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

    public getDaysInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Days (0 to 365)";
        return val_$;
    }

    private getDaysInputLabelTextForAngular__CachedResult: string = undefined;
    public getDaysInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDaysInputLabelTextForAngular__CachedResult === undefined) {
            this.getDaysInputLabelTextForAngular__CachedResult = null;
            this.getDaysInputLabelTextForAngular__update();
        }
        return this.getDaysInputLabelTextForAngular__CachedResult;
    }

    public getDaysInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDaysInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDaysInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDaysInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDaysInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDaysInputLabelTextForAngular__update())
        )).then(__v => this.getDaysInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDaysInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDaysInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDaysInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDaysEntry(__regObsToDomainObj, __regObsToStateVar), "_daysEntry");
        return val_$;
    }

    private getDaysInputEntryForAngular__CachedResult: string = undefined;
    public getDaysInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDaysInputEntryForAngular__CachedResult === undefined) {
            this.getDaysInputEntryForAngular__CachedResult = null;
            this.getDaysInputEntryForAngular__update();
        }
        return this.getDaysInputEntryForAngular__CachedResult;
    }

    public getDaysInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getDaysInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getDaysInputEntryForAngular__update' + this.computeHash([]), () => this.getDaysInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDaysInputEntryForAngular__update' + this.computeHash([]), () => this.getDaysInputEntryForAngular__update())
        )).then(__v => this.getDaysInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDaysInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDaysInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDaysInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDaysInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDaysInputEntry(conv_val_$);
        this.setDaysEntry(val_$);
    }

    public getHoursInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Hours (0 to 23)";
        return val_$;
    }

    private getHoursInputLabelTextForAngular__CachedResult: string = undefined;
    public getHoursInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursInputLabelTextForAngular__CachedResult === undefined) {
            this.getHoursInputLabelTextForAngular__CachedResult = null;
            this.getHoursInputLabelTextForAngular__update();
        }
        return this.getHoursInputLabelTextForAngular__CachedResult;
    }

    public getHoursInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getHoursInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getHoursInputLabelTextForAngular__update' + this.computeHash([]), () => this.getHoursInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursInputLabelTextForAngular__update' + this.computeHash([]), () => this.getHoursInputLabelTextForAngular__update())
        )).then(__v => this.getHoursInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHoursInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHoursInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getHoursEntry(__regObsToDomainObj, __regObsToStateVar), "_hoursEntry");
        return val_$;
    }

    private getHoursInputEntryForAngular__CachedResult: string = undefined;
    public getHoursInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursInputEntryForAngular__CachedResult === undefined) {
            this.getHoursInputEntryForAngular__CachedResult = null;
            this.getHoursInputEntryForAngular__update();
        }
        return this.getHoursInputEntryForAngular__CachedResult;
    }

    public getHoursInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getHoursInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getHoursInputEntryForAngular__update' + this.computeHash([]), () => this.getHoursInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursInputEntryForAngular__update' + this.computeHash([]), () => this.getHoursInputEntryForAngular__update())
        )).then(__v => this.getHoursInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHoursInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertHoursInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setHoursInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertHoursInputEntry(conv_val_$);
        this.setHoursEntry(val_$);
    }

    public getMinutesInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Minutes (0 to 59)";
        return val_$;
    }

    private getMinutesInputLabelTextForAngular__CachedResult: string = undefined;
    public getMinutesInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMinutesInputLabelTextForAngular__CachedResult === undefined) {
            this.getMinutesInputLabelTextForAngular__CachedResult = null;
            this.getMinutesInputLabelTextForAngular__update();
        }
        return this.getMinutesInputLabelTextForAngular__CachedResult;
    }

    public getMinutesInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getMinutesInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getMinutesInputLabelTextForAngular__update' + this.computeHash([]), () => this.getMinutesInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMinutesInputLabelTextForAngular__update' + this.computeHash([]), () => this.getMinutesInputLabelTextForAngular__update())
        )).then(__v => this.getMinutesInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMinutesInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMinutesInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMinutesInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMinutesEntry(__regObsToDomainObj, __regObsToStateVar), "_minutesEntry");
        return val_$;
    }

    private getMinutesInputEntryForAngular__CachedResult: string = undefined;
    public getMinutesInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMinutesInputEntryForAngular__CachedResult === undefined) {
            this.getMinutesInputEntryForAngular__CachedResult = null;
            this.getMinutesInputEntryForAngular__update();
        }
        return this.getMinutesInputEntryForAngular__CachedResult;
    }

    public getMinutesInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getMinutesInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getMinutesInputEntryForAngular__update' + this.computeHash([]), () => this.getMinutesInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMinutesInputEntryForAngular__update' + this.computeHash([]), () => this.getMinutesInputEntryForAngular__update())
        )).then(__v => this.getMinutesInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMinutesInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMinutesInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMinutesInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setMinutesInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertMinutesInputEntry(conv_val_$);
        this.setMinutesEntry(val_$);
    }

    public getTimeRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTimeRowHeightForAngular__CachedResult: string = undefined;
    public getTimeRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeRowHeightForAngular__CachedResult === undefined) {
            this.getTimeRowHeightForAngular__CachedResult = null;
            this.getTimeRowHeightForAngular__update();
        }
        return this.getTimeRowHeightForAngular__CachedResult;
    }

    public getTimeRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getTimeRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getTimeRowHeightForAngular__update' + this.computeHash([]), () => this.getTimeRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeRowHeightForAngular__update' + this.computeHash([]), () => this.getTimeRowHeightForAngular__update())
        )).then(__v => this.getTimeRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimeRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSpeedInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Speed multiplier s (1 to 500)";
        return val_$;
    }

    private getSpeedInputLabelTextForAngular__CachedResult: string = undefined;
    public getSpeedInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedInputLabelTextForAngular__CachedResult === undefined) {
            this.getSpeedInputLabelTextForAngular__CachedResult = null;
            this.getSpeedInputLabelTextForAngular__update();
        }
        return this.getSpeedInputLabelTextForAngular__CachedResult;
    }

    public getSpeedInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getSpeedInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getSpeedInputLabelTextForAngular__update' + this.computeHash([]), () => this.getSpeedInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedInputLabelTextForAngular__update' + this.computeHash([]), () => this.getSpeedInputLabelTextForAngular__update())
        )).then(__v => this.getSpeedInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSpeedInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSpeedInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSpeedEntry(__regObsToDomainObj, __regObsToStateVar), "_speedEntry");
        return val_$;
    }

    private getSpeedInputEntryForAngular__CachedResult: string = undefined;
    public getSpeedInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedInputEntryForAngular__CachedResult === undefined) {
            this.getSpeedInputEntryForAngular__CachedResult = null;
            this.getSpeedInputEntryForAngular__update();
        }
        return this.getSpeedInputEntryForAngular__CachedResult;
    }

    public getSpeedInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getSpeedInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getSpeedInputEntryForAngular__update' + this.computeHash([]), () => this.getSpeedInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedInputEntryForAngular__update' + this.computeHash([]), () => this.getSpeedInputEntryForAngular__update())
        )).then(__v => this.getSpeedInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSpeedInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSpeedInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSpeedInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSpeedInputEntry(conv_val_$);
        this.setSpeedEntry(val_$);
    }

    public getIntervalInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Package generation interval g in minutes (1.0 to 5.0)";
        return val_$;
    }

    private getIntervalInputLabelTextForAngular__CachedResult: string = undefined;
    public getIntervalInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalInputLabelTextForAngular__CachedResult === undefined) {
            this.getIntervalInputLabelTextForAngular__CachedResult = null;
            this.getIntervalInputLabelTextForAngular__update();
        }
        return this.getIntervalInputLabelTextForAngular__CachedResult;
    }

    public getIntervalInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getIntervalInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getIntervalInputLabelTextForAngular__update' + this.computeHash([]), () => this.getIntervalInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalInputLabelTextForAngular__update' + this.computeHash([]), () => this.getIntervalInputLabelTextForAngular__update())
        )).then(__v => this.getIntervalInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getIntervalEntry(__regObsToDomainObj, __regObsToStateVar), "_intervalEntry");
        return val_$;
    }

    private getIntervalInputEntryForAngular__CachedResult: string = undefined;
    public getIntervalInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalInputEntryForAngular__CachedResult === undefined) {
            this.getIntervalInputEntryForAngular__CachedResult = null;
            this.getIntervalInputEntryForAngular__update();
        }
        return this.getIntervalInputEntryForAngular__CachedResult;
    }

    public getIntervalInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getIntervalInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getIntervalInputEntryForAngular__update' + this.computeHash([]), () => this.getIntervalInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalInputEntryForAngular__update' + this.computeHash([]), () => this.getIntervalInputEntryForAngular__update())
        )).then(__v => this.getIntervalInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertIntervalInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setIntervalInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertIntervalInputEntry(conv_val_$);
        this.setIntervalEntry(val_$);
    }

    public getRunRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunRowHeightForAngular__CachedResult: string = undefined;
    public getRunRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunRowHeightForAngular__CachedResult === undefined) {
            this.getRunRowHeightForAngular__CachedResult = null;
            this.getRunRowHeightForAngular__update();
        }
        return this.getRunRowHeightForAngular__CachedResult;
    }

    public getRunRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunRowHeightForAngular__update' + this.computeHash([]), () => this.getRunRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunRowHeightForAngular__update' + this.computeHash([]), () => this.getRunRowHeightForAngular__update())
        )).then(__v => this.getRunRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLine01InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "SortingLine01 multiplier m (0.5 to 2.0)";
        return val_$;
    }

    private getSortingLine01InputLabelTextForAngular__CachedResult: string = undefined;
    public getSortingLine01InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLine01InputLabelTextForAngular__CachedResult === undefined) {
            this.getSortingLine01InputLabelTextForAngular__CachedResult = null;
            this.getSortingLine01InputLabelTextForAngular__update();
        }
        return this.getSortingLine01InputLabelTextForAngular__CachedResult;
    }

    public getSortingLine01InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getSortingLine01InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getSortingLine01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getSortingLine01InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLine01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getSortingLine01InputLabelTextForAngular__update())
        )).then(__v => this.getSortingLine01InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLine01InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLine01InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLine01InputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSortingLine01Entry(__regObsToDomainObj, __regObsToStateVar), "_sortingLine01Entry");
        return val_$;
    }

    private getSortingLine01InputEntryForAngular__CachedResult: string = undefined;
    public getSortingLine01InputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLine01InputEntryForAngular__CachedResult === undefined) {
            this.getSortingLine01InputEntryForAngular__CachedResult = null;
            this.getSortingLine01InputEntryForAngular__update();
        }
        return this.getSortingLine01InputEntryForAngular__CachedResult;
    }

    public getSortingLine01InputEntryForAngular__update(): void {
        
        Promise.resolve(this.getSortingLine01InputEntryForAngular(
            this.createDomainObserverRegisterFunction('getSortingLine01InputEntryForAngular__update' + this.computeHash([]), () => this.getSortingLine01InputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLine01InputEntryForAngular__update' + this.computeHash([]), () => this.getSortingLine01InputEntryForAngular__update())
        )).then(__v => this.getSortingLine01InputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLine01InputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLine01InputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSortingLine01InputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSortingLine01InputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSortingLine01InputEntry(conv_val_$);
        this.setSortingLine01Entry(val_$);
    }

    public getVacuumGripper02InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "VacuumGripper02 multiplier m (0.5 to 2.0)";
        return val_$;
    }

    private getVacuumGripper02InputLabelTextForAngular__CachedResult: string = undefined;
    public getVacuumGripper02InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper02InputLabelTextForAngular__CachedResult === undefined) {
            this.getVacuumGripper02InputLabelTextForAngular__CachedResult = null;
            this.getVacuumGripper02InputLabelTextForAngular__update();
        }
        return this.getVacuumGripper02InputLabelTextForAngular__CachedResult;
    }

    public getVacuumGripper02InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper02InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper02InputLabelTextForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper02InputLabelTextForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02InputLabelTextForAngular__update())
        )).then(__v => this.getVacuumGripper02InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper02InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper02InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper02InputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getVacuumGripper02Entry(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper02Entry");
        return val_$;
    }

    private getVacuumGripper02InputEntryForAngular__CachedResult: string = undefined;
    public getVacuumGripper02InputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper02InputEntryForAngular__CachedResult === undefined) {
            this.getVacuumGripper02InputEntryForAngular__CachedResult = null;
            this.getVacuumGripper02InputEntryForAngular__update();
        }
        return this.getVacuumGripper02InputEntryForAngular__CachedResult;
    }

    public getVacuumGripper02InputEntryForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper02InputEntryForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper02InputEntryForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02InputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper02InputEntryForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02InputEntryForAngular__update())
        )).then(__v => this.getVacuumGripper02InputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper02InputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper02InputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertVacuumGripper02InputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setVacuumGripper02InputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertVacuumGripper02InputEntry(conv_val_$);
        this.setVacuumGripper02Entry(val_$);
    }

    public getConveyorBelt01InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "ConveyorBelt01 multiplier m (0.5 to 2.0)";
        return val_$;
    }

    private getConveyorBelt01InputLabelTextForAngular__CachedResult: string = undefined;
    public getConveyorBelt01InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBelt01InputLabelTextForAngular__CachedResult === undefined) {
            this.getConveyorBelt01InputLabelTextForAngular__CachedResult = null;
            this.getConveyorBelt01InputLabelTextForAngular__update();
        }
        return this.getConveyorBelt01InputLabelTextForAngular__CachedResult;
    }

    public getConveyorBelt01InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBelt01InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBelt01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBelt01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01InputLabelTextForAngular__update())
        )).then(__v => this.getConveyorBelt01InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBelt01InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBelt01InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBelt01InputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getConveyorBelt01Entry(__regObsToDomainObj, __regObsToStateVar), "_conveyorBelt01Entry");
        return val_$;
    }

    private getConveyorBelt01InputEntryForAngular__CachedResult: string = undefined;
    public getConveyorBelt01InputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBelt01InputEntryForAngular__CachedResult === undefined) {
            this.getConveyorBelt01InputEntryForAngular__CachedResult = null;
            this.getConveyorBelt01InputEntryForAngular__update();
        }
        return this.getConveyorBelt01InputEntryForAngular__CachedResult;
    }

    public getConveyorBelt01InputEntryForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBelt01InputEntryForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBelt01InputEntryForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01InputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBelt01InputEntryForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01InputEntryForAngular__update())
        )).then(__v => this.getConveyorBelt01InputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBelt01InputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBelt01InputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertConveyorBelt01InputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setConveyorBelt01InputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertConveyorBelt01InputEntry(conv_val_$);
        this.setConveyorBelt01Entry(val_$);
    }

    public getVacuumGripper01InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "VacuumGripper01 multiplier m (0.5 to 2.0)";
        return val_$;
    }

    private getVacuumGripper01InputLabelTextForAngular__CachedResult: string = undefined;
    public getVacuumGripper01InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper01InputLabelTextForAngular__CachedResult === undefined) {
            this.getVacuumGripper01InputLabelTextForAngular__CachedResult = null;
            this.getVacuumGripper01InputLabelTextForAngular__update();
        }
        return this.getVacuumGripper01InputLabelTextForAngular__CachedResult;
    }

    public getVacuumGripper01InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper01InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01InputLabelTextForAngular__update())
        )).then(__v => this.getVacuumGripper01InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper01InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper01InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper01InputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getVacuumGripper01Entry(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper01Entry");
        return val_$;
    }

    private getVacuumGripper01InputEntryForAngular__CachedResult: string = undefined;
    public getVacuumGripper01InputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper01InputEntryForAngular__CachedResult === undefined) {
            this.getVacuumGripper01InputEntryForAngular__CachedResult = null;
            this.getVacuumGripper01InputEntryForAngular__update();
        }
        return this.getVacuumGripper01InputEntryForAngular__CachedResult;
    }

    public getVacuumGripper01InputEntryForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper01InputEntryForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper01InputEntryForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01InputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper01InputEntryForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01InputEntryForAngular__update())
        )).then(__v => this.getVacuumGripper01InputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper01InputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper01InputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertVacuumGripper01InputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setVacuumGripper01InputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertVacuumGripper01InputEntry(conv_val_$);
        this.setVacuumGripper01Entry(val_$);
    }

    public getMultiProcessing01InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "MultiProcessing01 multiplier m (0.5 to 2.0)";
        return val_$;
    }

    private getMultiProcessing01InputLabelTextForAngular__CachedResult: string = undefined;
    public getMultiProcessing01InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessing01InputLabelTextForAngular__CachedResult === undefined) {
            this.getMultiProcessing01InputLabelTextForAngular__CachedResult = null;
            this.getMultiProcessing01InputLabelTextForAngular__update();
        }
        return this.getMultiProcessing01InputLabelTextForAngular__CachedResult;
    }

    public getMultiProcessing01InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessing01InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessing01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessing01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01InputLabelTextForAngular__update())
        )).then(__v => this.getMultiProcessing01InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessing01InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessing01InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessing01InputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMultiProcessing01Entry(__regObsToDomainObj, __regObsToStateVar), "_multiProcessing01Entry");
        return val_$;
    }

    private getMultiProcessing01InputEntryForAngular__CachedResult: string = undefined;
    public getMultiProcessing01InputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessing01InputEntryForAngular__CachedResult === undefined) {
            this.getMultiProcessing01InputEntryForAngular__CachedResult = null;
            this.getMultiProcessing01InputEntryForAngular__update();
        }
        return this.getMultiProcessing01InputEntryForAngular__CachedResult;
    }

    public getMultiProcessing01InputEntryForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessing01InputEntryForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessing01InputEntryForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01InputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessing01InputEntryForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01InputEntryForAngular__update())
        )).then(__v => this.getMultiProcessing01InputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessing01InputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessing01InputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMultiProcessing01InputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setMultiProcessing01InputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertMultiProcessing01InputEntry(conv_val_$);
        this.setMultiProcessing01Entry(val_$);
    }

    public getHighBay01InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "HighBay01 multiplier m (0.5 to 2.0)";
        return val_$;
    }

    private getHighBay01InputLabelTextForAngular__CachedResult: string = undefined;
    public getHighBay01InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBay01InputLabelTextForAngular__CachedResult === undefined) {
            this.getHighBay01InputLabelTextForAngular__CachedResult = null;
            this.getHighBay01InputLabelTextForAngular__update();
        }
        return this.getHighBay01InputLabelTextForAngular__CachedResult;
    }

    public getHighBay01InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getHighBay01InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getHighBay01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getHighBay01InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBay01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getHighBay01InputLabelTextForAngular__update())
        )).then(__v => this.getHighBay01InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBay01InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBay01InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBay01InputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getHighBay01Entry(__regObsToDomainObj, __regObsToStateVar), "_highBay01Entry");
        return val_$;
    }

    private getHighBay01InputEntryForAngular__CachedResult: string = undefined;
    public getHighBay01InputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBay01InputEntryForAngular__CachedResult === undefined) {
            this.getHighBay01InputEntryForAngular__CachedResult = null;
            this.getHighBay01InputEntryForAngular__update();
        }
        return this.getHighBay01InputEntryForAngular__CachedResult;
    }

    public getHighBay01InputEntryForAngular__update(): void {
        
        Promise.resolve(this.getHighBay01InputEntryForAngular(
            this.createDomainObserverRegisterFunction('getHighBay01InputEntryForAngular__update' + this.computeHash([]), () => this.getHighBay01InputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBay01InputEntryForAngular__update' + this.computeHash([]), () => this.getHighBay01InputEntryForAngular__update())
        )).then(__v => this.getHighBay01InputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBay01InputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBay01InputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertHighBay01InputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setHighBay01InputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertHighBay01InputEntry(conv_val_$);
        this.setHighBay01Entry(val_$);
    }

    public getMultiplierRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMultiplierRowHeightForAngular__CachedResult: string = undefined;
    public getMultiplierRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiplierRowHeightForAngular__CachedResult === undefined) {
            this.getMultiplierRowHeightForAngular__CachedResult = null;
            this.getMultiplierRowHeightForAngular__update();
        }
        return this.getMultiplierRowHeightForAngular__CachedResult;
    }

    public getMultiplierRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getMultiplierRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getMultiplierRowHeightForAngular__update' + this.computeHash([]), () => this.getMultiplierRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiplierRowHeightForAngular__update' + this.computeHash([]), () => this.getMultiplierRowHeightForAngular__update())
        )).then(__v => this.getMultiplierRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiplierRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiplierRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiplierRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getMultiplierRowWrapForAngular__CachedResult: string = undefined;
    public getMultiplierRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiplierRowWrapForAngular__CachedResult === undefined) {
            this.getMultiplierRowWrapForAngular__CachedResult = null;
            this.getMultiplierRowWrapForAngular__update();
        }
        return this.getMultiplierRowWrapForAngular__CachedResult;
    }

    public getMultiplierRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getMultiplierRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getMultiplierRowWrapForAngular__update' + this.computeHash([]), () => this.getMultiplierRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiplierRowWrapForAngular__update' + this.computeHash([]), () => this.getMultiplierRowWrapForAngular__update())
        )).then(__v => this.getMultiplierRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiplierRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiplierRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDurationTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getDurationLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDurationTextValueForAngular__CachedResult: string = undefined;
    public getDurationTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationTextValueForAngular__CachedResult === undefined) {
            this.getDurationTextValueForAngular__CachedResult = null;
            this.getDurationTextValueForAngular__update();
        }
        return this.getDurationTextValueForAngular__CachedResult;
    }

    public getDurationTextValueForAngular__update(): void {
        
        Promise.resolve(this.getDurationTextValueForAngular(
            this.createDomainObserverRegisterFunction('getDurationTextValueForAngular__update' + this.computeHash([]), () => this.getDurationTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationTextValueForAngular__update' + this.computeHash([]), () => this.getDurationTextValueForAngular__update())
        )).then(__v => this.getDurationTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRealDurationLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getRealDurationTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getRealDurationLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRealDurationTextValueForAngular__CachedResult: string = undefined;
    public getRealDurationTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealDurationTextValueForAngular__CachedResult === undefined) {
            this.getRealDurationTextValueForAngular__CachedResult = null;
            this.getRealDurationTextValueForAngular__update();
        }
        return this.getRealDurationTextValueForAngular__CachedResult;
    }

    public getRealDurationTextValueForAngular__update(): void {
        
        Promise.resolve(this.getRealDurationTextValueForAngular(
            this.createDomainObserverRegisterFunction('getRealDurationTextValueForAngular__update' + this.computeHash([]), () => this.getRealDurationTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealDurationTextValueForAngular__update' + this.computeHash([]), () => this.getRealDurationTextValueForAngular__update())
        )).then(__v => this.getRealDurationTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealDurationTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealDurationTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public hasError(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getErrorText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getErrorTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getErrorText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getErrorTextValueForAngular__CachedResult: string = undefined;
    public getErrorTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorTextValueForAngular__CachedResult === undefined) {
            this.getErrorTextValueForAngular__CachedResult = null;
            this.getErrorTextValueForAngular__update();
        }
        return this.getErrorTextValueForAngular__CachedResult;
    }

    public getErrorTextValueForAngular__update(): void {
        
        Promise.resolve(this.getErrorTextValueForAngular(
            this.createDomainObserverRegisterFunction('getErrorTextValueForAngular__update' + this.computeHash([]), () => this.getErrorTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorTextValueForAngular__update' + this.computeHash([]), () => this.getErrorTextValueForAngular__update())
        )).then(__v => this.getErrorTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasError(__regObsToDomainObj, __regObsToStateVar);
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

    public getErrorRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getErrorRowHeightForAngular__CachedResult: string = undefined;
    public getErrorRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorRowHeightForAngular__CachedResult === undefined) {
            this.getErrorRowHeightForAngular__CachedResult = null;
            this.getErrorRowHeightForAngular__update();
        }
        return this.getErrorRowHeightForAngular__CachedResult;
    }

    public getErrorRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getErrorRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getErrorRowHeightForAngular__update' + this.computeHash([]), () => this.getErrorRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorRowHeightForAngular__update' + this.computeHash([]), () => this.getErrorRowHeightForAngular__update())
        )).then(__v => this.getErrorRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public restoreDefaults(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getRestoreButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Restore defaults";
        return val_$;
    }

    private getRestoreButtonLabelForAngular__CachedResult: string = undefined;
    public getRestoreButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRestoreButtonLabelForAngular__CachedResult === undefined) {
            this.getRestoreButtonLabelForAngular__CachedResult = null;
            this.getRestoreButtonLabelForAngular__update();
        }
        return this.getRestoreButtonLabelForAngular__CachedResult;
    }

    public getRestoreButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getRestoreButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getRestoreButtonLabelForAngular__update' + this.computeHash([]), () => this.getRestoreButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRestoreButtonLabelForAngular__update' + this.computeHash([]), () => this.getRestoreButtonLabelForAngular__update())
        )).then(__v => this.getRestoreButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRestoreButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRestoreButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public restoreButtonLeftClick(event_$: void) {
        if (this.restoreDefaults() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.restoreDefaults());
        }
    }

    public getFormColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getFormColumnHeightForAngular__CachedResult: string = undefined;
    public getFormColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormColumnHeightForAngular__CachedResult === undefined) {
            this.getFormColumnHeightForAngular__CachedResult = null;
            this.getFormColumnHeightForAngular__update();
        }
        return this.getFormColumnHeightForAngular__CachedResult;
    }

    public getFormColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getFormColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getFormColumnHeightForAngular__update' + this.computeHash([]), () => this.getFormColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormColumnHeightForAngular__update' + this.computeHash([]), () => this.getFormColumnHeightForAngular__update())
        )).then(__v => this.getFormColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormColumnHeight(__regObsToDomainObj, __regObsToStateVar);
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

    protected allVarsInited: boolean = false;
    public init() {
        this.initDaysEntry();
    }

    public destroy() {
    }
}
SimulationParameterFormTOP["__class"] = "gui.SimulationParameterFormTOP";



