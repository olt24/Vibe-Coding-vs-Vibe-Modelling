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

    /*private*/ _nameEntry: string;

    _nameEntrySetExternally: boolean;

    /*private*/ _speedEntry: string;

    _speedEntrySetExternally: boolean;

    /*private*/ _fullRun: boolean;

    _fullRunSetExternally: boolean;

    /*private*/ _useSortingLine: boolean;

    _useSortingLineSetExternally: boolean;

    /*private*/ _useVacuumGripper1: boolean;

    _useVacuumGripper1SetExternally: boolean;

    /*private*/ _useConveyorBelt: boolean;

    _useConveyorBeltSetExternally: boolean;

    /*private*/ _useVacuumGripper2: boolean;

    _useVacuumGripper2SetExternally: boolean;

    /*private*/ _useMultiProcessing: boolean;

    _useMultiProcessingSetExternally: boolean;

    /*private*/ _useHighBay: boolean;

    _useHighBaySetExternally: boolean;

    /*private*/ _errorChanceEntry: string;

    _errorChanceEntrySetExternally: boolean;

    /*private*/ _nonRecoverableEntry: string;

    _nonRecoverableEntrySetExternally: boolean;

    /*private*/ _retriesEntry: string;

    _retriesEntrySetExternally: boolean;

    /*private*/ _recoveryEntry: string;

    _recoveryEntrySetExternally: boolean;

    /*private*/ _redEntry: string;

    _redEntrySetExternally: boolean;

    /*private*/ _blueEntry: string;

    _blueEntrySetExternally: boolean;

    /*private*/ _orderEntry: string;

    _orderEntrySetExternally: boolean;

    /*private*/ _seedEntry: string;

    _seedEntrySetExternally: boolean;

    /*private*/ _verboseLog: boolean;

    _verboseLogSetExternally: boolean;

    /*private*/ _messageText: string;

    _messageTextSetExternally: boolean;

    /*private*/ _filterEntry: string;

    _filterEntrySetExternally: boolean;

    /*private*/ _sortEntry: string;

    _sortEntrySetExternally: boolean;

    /*private*/ _directionEntry: string;

    _directionEntrySetExternally: boolean;

    /*private*/ _detailsOpen: boolean;

    _detailsOpenSetExternally: boolean;

    /*private*/ _selectedRunId: string;

    _selectedRunIdSetExternally: boolean;

    public constructor() {
        super();
        if (this._simulations === undefined) { this._simulations = null; }
        this._simulationsSetExternally = false;
        if (this._nameEntry === undefined) { this._nameEntry = null; }
        this._nameEntrySetExternally = false;
        if (this._speedEntry === undefined) { this._speedEntry = null; }
        this._speedEntrySetExternally = false;
        if (this._fullRun === undefined) { this._fullRun = null; }
        this._fullRunSetExternally = false;
        if (this._useSortingLine === undefined) { this._useSortingLine = null; }
        this._useSortingLineSetExternally = false;
        if (this._useVacuumGripper1 === undefined) { this._useVacuumGripper1 = null; }
        this._useVacuumGripper1SetExternally = false;
        if (this._useConveyorBelt === undefined) { this._useConveyorBelt = null; }
        this._useConveyorBeltSetExternally = false;
        if (this._useVacuumGripper2 === undefined) { this._useVacuumGripper2 = null; }
        this._useVacuumGripper2SetExternally = false;
        if (this._useMultiProcessing === undefined) { this._useMultiProcessing = null; }
        this._useMultiProcessingSetExternally = false;
        if (this._useHighBay === undefined) { this._useHighBay = null; }
        this._useHighBaySetExternally = false;
        if (this._errorChanceEntry === undefined) { this._errorChanceEntry = null; }
        this._errorChanceEntrySetExternally = false;
        if (this._nonRecoverableEntry === undefined) { this._nonRecoverableEntry = null; }
        this._nonRecoverableEntrySetExternally = false;
        if (this._retriesEntry === undefined) { this._retriesEntry = null; }
        this._retriesEntrySetExternally = false;
        if (this._recoveryEntry === undefined) { this._recoveryEntry = null; }
        this._recoveryEntrySetExternally = false;
        if (this._redEntry === undefined) { this._redEntry = null; }
        this._redEntrySetExternally = false;
        if (this._blueEntry === undefined) { this._blueEntry = null; }
        this._blueEntrySetExternally = false;
        if (this._orderEntry === undefined) { this._orderEntry = null; }
        this._orderEntrySetExternally = false;
        if (this._seedEntry === undefined) { this._seedEntry = null; }
        this._seedEntrySetExternally = false;
        if (this._verboseLog === undefined) { this._verboseLog = null; }
        this._verboseLogSetExternally = false;
        if (this._messageText === undefined) { this._messageText = null; }
        this._messageTextSetExternally = false;
        if (this._filterEntry === undefined) { this._filterEntry = null; }
        this._filterEntrySetExternally = false;
        if (this._sortEntry === undefined) { this._sortEntry = null; }
        this._sortEntrySetExternally = false;
        if (this._directionEntry === undefined) { this._directionEntry = null; }
        this._directionEntrySetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
        if (this._selectedRunId === undefined) { this._selectedRunId = null; }
        this._selectedRunIdSetExternally = false;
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

    public async setSimulations(val: Array<Simulation>) {
        this._simulationsSetExternally = true;
        this._simulations = val;
        this.notifySimulationsObservers();
    }

    async setSimulationsInternal(val: Array<Simulation>) {
        this._simulations = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getNameEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._nameEntry;
    }

    private getNameEntryForAngular__CachedResult: string = undefined;
    public getNameEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameEntryForAngular__CachedResult === undefined) {
            this.getNameEntryForAngular__CachedResult = null;
            this.getNameEntryForAngular__update();
        }
        return this.getNameEntryForAngular__CachedResult;
    }

    public getNameEntryForAngular__update(): void {
        
        Promise.resolve(this.getNameEntryForAngular(
            this.createDomainObserverRegisterFunction('getNameEntryForAngular__update' + this.computeHash([]), () => this.getNameEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameEntryForAngular__update' + this.computeHash([]), () => this.getNameEntryForAngular__update())
        )).then(__v => this.getNameEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getNameEntry(__regObsToDomainObj, __regObsToStateVar), "_nameEntry");
    }

    public notifyNameEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_nameEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getNameEntryForAngular__update();
    }

    public setNameEntry(val: string) {
        this._nameEntrySetExternally = true;
        this._nameEntry = val;
        this.notifyNameEntryObservers();
    }

    setNameEntryInternal(val: string) {
        this._nameEntry = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_speedEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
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

    public isFullRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._fullRun;
    }

    private isFullRunForAngular__CachedResult: boolean = undefined;
    public isFullRunForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isFullRunForAngular__CachedResult === undefined) {
            this.isFullRunForAngular__CachedResult = null;
            this.isFullRunForAngular__update();
        }
        return this.isFullRunForAngular__CachedResult;
    }

    public isFullRunForAngular__update(): void {
        
        Promise.resolve(this.isFullRunForAngular(
            this.createDomainObserverRegisterFunction('isFullRunForAngular__update' + this.computeHash([]), () => this.isFullRunForAngular__update()),
            this.createStateVarObserverRegisterFunction('isFullRunForAngular__update' + this.computeHash([]), () => this.isFullRunForAngular__update())
        )).then(__v => this.isFullRunForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isFullRunForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isFullRun(__regObsToDomainObj, __regObsToStateVar), "_fullRun");
    }

    public notifyFullRunObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_fullRun", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.isFullRunForAngular__update();
    }

    public setFullRun(val: boolean) {
        this._fullRunSetExternally = true;
        this._fullRun = val;
        this.notifyFullRunObservers();
    }

    setFullRunInternal(val: boolean) {
        this._fullRun = val;
    }

    public isUseSortingLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._useSortingLine;
    }

    private isUseSortingLineForAngular__CachedResult: boolean = undefined;
    public isUseSortingLineForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isUseSortingLineForAngular__CachedResult === undefined) {
            this.isUseSortingLineForAngular__CachedResult = null;
            this.isUseSortingLineForAngular__update();
        }
        return this.isUseSortingLineForAngular__CachedResult;
    }

    public isUseSortingLineForAngular__update(): void {
        
        Promise.resolve(this.isUseSortingLineForAngular(
            this.createDomainObserverRegisterFunction('isUseSortingLineForAngular__update' + this.computeHash([]), () => this.isUseSortingLineForAngular__update()),
            this.createStateVarObserverRegisterFunction('isUseSortingLineForAngular__update' + this.computeHash([]), () => this.isUseSortingLineForAngular__update())
        )).then(__v => this.isUseSortingLineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isUseSortingLineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isUseSortingLine(__regObsToDomainObj, __regObsToStateVar), "_useSortingLine");
    }

    public notifyUseSortingLineObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_useSortingLine", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.isUseSortingLineForAngular__update();
    }

    public setUseSortingLine(val: boolean) {
        this._useSortingLineSetExternally = true;
        this._useSortingLine = val;
        this.notifyUseSortingLineObservers();
    }

    setUseSortingLineInternal(val: boolean) {
        this._useSortingLine = val;
    }

    public isUseVacuumGripper1(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._useVacuumGripper1;
    }

    private isUseVacuumGripper1ForAngular__CachedResult: boolean = undefined;
    public isUseVacuumGripper1ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isUseVacuumGripper1ForAngular__CachedResult === undefined) {
            this.isUseVacuumGripper1ForAngular__CachedResult = null;
            this.isUseVacuumGripper1ForAngular__update();
        }
        return this.isUseVacuumGripper1ForAngular__CachedResult;
    }

    public isUseVacuumGripper1ForAngular__update(): void {
        
        Promise.resolve(this.isUseVacuumGripper1ForAngular(
            this.createDomainObserverRegisterFunction('isUseVacuumGripper1ForAngular__update' + this.computeHash([]), () => this.isUseVacuumGripper1ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isUseVacuumGripper1ForAngular__update' + this.computeHash([]), () => this.isUseVacuumGripper1ForAngular__update())
        )).then(__v => this.isUseVacuumGripper1ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isUseVacuumGripper1ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isUseVacuumGripper1(__regObsToDomainObj, __regObsToStateVar), "_useVacuumGripper1");
    }

    public notifyUseVacuumGripper1Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_useVacuumGripper1", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.isUseVacuumGripper1ForAngular__update();
    }

    public setUseVacuumGripper1(val: boolean) {
        this._useVacuumGripper1SetExternally = true;
        this._useVacuumGripper1 = val;
        this.notifyUseVacuumGripper1Observers();
    }

    setUseVacuumGripper1Internal(val: boolean) {
        this._useVacuumGripper1 = val;
    }

    public isUseConveyorBelt(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._useConveyorBelt;
    }

    private isUseConveyorBeltForAngular__CachedResult: boolean = undefined;
    public isUseConveyorBeltForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isUseConveyorBeltForAngular__CachedResult === undefined) {
            this.isUseConveyorBeltForAngular__CachedResult = null;
            this.isUseConveyorBeltForAngular__update();
        }
        return this.isUseConveyorBeltForAngular__CachedResult;
    }

    public isUseConveyorBeltForAngular__update(): void {
        
        Promise.resolve(this.isUseConveyorBeltForAngular(
            this.createDomainObserverRegisterFunction('isUseConveyorBeltForAngular__update' + this.computeHash([]), () => this.isUseConveyorBeltForAngular__update()),
            this.createStateVarObserverRegisterFunction('isUseConveyorBeltForAngular__update' + this.computeHash([]), () => this.isUseConveyorBeltForAngular__update())
        )).then(__v => this.isUseConveyorBeltForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isUseConveyorBeltForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isUseConveyorBelt(__regObsToDomainObj, __regObsToStateVar), "_useConveyorBelt");
    }

    public notifyUseConveyorBeltObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_useConveyorBelt", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.isUseConveyorBeltForAngular__update();
    }

    public setUseConveyorBelt(val: boolean) {
        this._useConveyorBeltSetExternally = true;
        this._useConveyorBelt = val;
        this.notifyUseConveyorBeltObservers();
    }

    setUseConveyorBeltInternal(val: boolean) {
        this._useConveyorBelt = val;
    }

    public isUseVacuumGripper2(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._useVacuumGripper2;
    }

    private isUseVacuumGripper2ForAngular__CachedResult: boolean = undefined;
    public isUseVacuumGripper2ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isUseVacuumGripper2ForAngular__CachedResult === undefined) {
            this.isUseVacuumGripper2ForAngular__CachedResult = null;
            this.isUseVacuumGripper2ForAngular__update();
        }
        return this.isUseVacuumGripper2ForAngular__CachedResult;
    }

    public isUseVacuumGripper2ForAngular__update(): void {
        
        Promise.resolve(this.isUseVacuumGripper2ForAngular(
            this.createDomainObserverRegisterFunction('isUseVacuumGripper2ForAngular__update' + this.computeHash([]), () => this.isUseVacuumGripper2ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isUseVacuumGripper2ForAngular__update' + this.computeHash([]), () => this.isUseVacuumGripper2ForAngular__update())
        )).then(__v => this.isUseVacuumGripper2ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isUseVacuumGripper2ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isUseVacuumGripper2(__regObsToDomainObj, __regObsToStateVar), "_useVacuumGripper2");
    }

    public notifyUseVacuumGripper2Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_useVacuumGripper2", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.isUseVacuumGripper2ForAngular__update();
    }

    public setUseVacuumGripper2(val: boolean) {
        this._useVacuumGripper2SetExternally = true;
        this._useVacuumGripper2 = val;
        this.notifyUseVacuumGripper2Observers();
    }

    setUseVacuumGripper2Internal(val: boolean) {
        this._useVacuumGripper2 = val;
    }

    public isUseMultiProcessing(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._useMultiProcessing;
    }

    private isUseMultiProcessingForAngular__CachedResult: boolean = undefined;
    public isUseMultiProcessingForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isUseMultiProcessingForAngular__CachedResult === undefined) {
            this.isUseMultiProcessingForAngular__CachedResult = null;
            this.isUseMultiProcessingForAngular__update();
        }
        return this.isUseMultiProcessingForAngular__CachedResult;
    }

    public isUseMultiProcessingForAngular__update(): void {
        
        Promise.resolve(this.isUseMultiProcessingForAngular(
            this.createDomainObserverRegisterFunction('isUseMultiProcessingForAngular__update' + this.computeHash([]), () => this.isUseMultiProcessingForAngular__update()),
            this.createStateVarObserverRegisterFunction('isUseMultiProcessingForAngular__update' + this.computeHash([]), () => this.isUseMultiProcessingForAngular__update())
        )).then(__v => this.isUseMultiProcessingForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isUseMultiProcessingForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isUseMultiProcessing(__regObsToDomainObj, __regObsToStateVar), "_useMultiProcessing");
    }

    public notifyUseMultiProcessingObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_useMultiProcessing", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.isUseMultiProcessingForAngular__update();
    }

    public setUseMultiProcessing(val: boolean) {
        this._useMultiProcessingSetExternally = true;
        this._useMultiProcessing = val;
        this.notifyUseMultiProcessingObservers();
    }

    setUseMultiProcessingInternal(val: boolean) {
        this._useMultiProcessing = val;
    }

    public isUseHighBay(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._useHighBay;
    }

    private isUseHighBayForAngular__CachedResult: boolean = undefined;
    public isUseHighBayForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isUseHighBayForAngular__CachedResult === undefined) {
            this.isUseHighBayForAngular__CachedResult = null;
            this.isUseHighBayForAngular__update();
        }
        return this.isUseHighBayForAngular__CachedResult;
    }

    public isUseHighBayForAngular__update(): void {
        
        Promise.resolve(this.isUseHighBayForAngular(
            this.createDomainObserverRegisterFunction('isUseHighBayForAngular__update' + this.computeHash([]), () => this.isUseHighBayForAngular__update()),
            this.createStateVarObserverRegisterFunction('isUseHighBayForAngular__update' + this.computeHash([]), () => this.isUseHighBayForAngular__update())
        )).then(__v => this.isUseHighBayForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isUseHighBayForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isUseHighBay(__regObsToDomainObj, __regObsToStateVar), "_useHighBay");
    }

    public notifyUseHighBayObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_useHighBay", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.isUseHighBayForAngular__update();
    }

    public setUseHighBay(val: boolean) {
        this._useHighBaySetExternally = true;
        this._useHighBay = val;
        this.notifyUseHighBayObservers();
    }

    setUseHighBayInternal(val: boolean) {
        this._useHighBay = val;
    }

    public getErrorChanceEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._errorChanceEntry;
    }

    private getErrorChanceEntryForAngular__CachedResult: string = undefined;
    public getErrorChanceEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorChanceEntryForAngular__CachedResult === undefined) {
            this.getErrorChanceEntryForAngular__CachedResult = null;
            this.getErrorChanceEntryForAngular__update();
        }
        return this.getErrorChanceEntryForAngular__CachedResult;
    }

    public getErrorChanceEntryForAngular__update(): void {
        
        Promise.resolve(this.getErrorChanceEntryForAngular(
            this.createDomainObserverRegisterFunction('getErrorChanceEntryForAngular__update' + this.computeHash([]), () => this.getErrorChanceEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorChanceEntryForAngular__update' + this.computeHash([]), () => this.getErrorChanceEntryForAngular__update())
        )).then(__v => this.getErrorChanceEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorChanceEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getErrorChanceEntry(__regObsToDomainObj, __regObsToStateVar), "_errorChanceEntry");
    }

    public notifyErrorChanceEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_errorChanceEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getErrorChanceEntryForAngular__update();
    }

    public setErrorChanceEntry(val: string) {
        this._errorChanceEntrySetExternally = true;
        this._errorChanceEntry = val;
        this.notifyErrorChanceEntryObservers();
    }

    setErrorChanceEntryInternal(val: string) {
        this._errorChanceEntry = val;
    }

    public getNonRecoverableEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._nonRecoverableEntry;
    }

    private getNonRecoverableEntryForAngular__CachedResult: string = undefined;
    public getNonRecoverableEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNonRecoverableEntryForAngular__CachedResult === undefined) {
            this.getNonRecoverableEntryForAngular__CachedResult = null;
            this.getNonRecoverableEntryForAngular__update();
        }
        return this.getNonRecoverableEntryForAngular__CachedResult;
    }

    public getNonRecoverableEntryForAngular__update(): void {
        
        Promise.resolve(this.getNonRecoverableEntryForAngular(
            this.createDomainObserverRegisterFunction('getNonRecoverableEntryForAngular__update' + this.computeHash([]), () => this.getNonRecoverableEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNonRecoverableEntryForAngular__update' + this.computeHash([]), () => this.getNonRecoverableEntryForAngular__update())
        )).then(__v => this.getNonRecoverableEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNonRecoverableEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getNonRecoverableEntry(__regObsToDomainObj, __regObsToStateVar), "_nonRecoverableEntry");
    }

    public notifyNonRecoverableEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_nonRecoverableEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getNonRecoverableEntryForAngular__update();
    }

    public setNonRecoverableEntry(val: string) {
        this._nonRecoverableEntrySetExternally = true;
        this._nonRecoverableEntry = val;
        this.notifyNonRecoverableEntryObservers();
    }

    setNonRecoverableEntryInternal(val: string) {
        this._nonRecoverableEntry = val;
    }

    public getRetriesEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._retriesEntry;
    }

    private getRetriesEntryForAngular__CachedResult: string = undefined;
    public getRetriesEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRetriesEntryForAngular__CachedResult === undefined) {
            this.getRetriesEntryForAngular__CachedResult = null;
            this.getRetriesEntryForAngular__update();
        }
        return this.getRetriesEntryForAngular__CachedResult;
    }

    public getRetriesEntryForAngular__update(): void {
        
        Promise.resolve(this.getRetriesEntryForAngular(
            this.createDomainObserverRegisterFunction('getRetriesEntryForAngular__update' + this.computeHash([]), () => this.getRetriesEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRetriesEntryForAngular__update' + this.computeHash([]), () => this.getRetriesEntryForAngular__update())
        )).then(__v => this.getRetriesEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRetriesEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getRetriesEntry(__regObsToDomainObj, __regObsToStateVar), "_retriesEntry");
    }

    public notifyRetriesEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_retriesEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getRetriesEntryForAngular__update();
    }

    public setRetriesEntry(val: string) {
        this._retriesEntrySetExternally = true;
        this._retriesEntry = val;
        this.notifyRetriesEntryObservers();
    }

    setRetriesEntryInternal(val: string) {
        this._retriesEntry = val;
    }

    public getRecoveryEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._recoveryEntry;
    }

    private getRecoveryEntryForAngular__CachedResult: string = undefined;
    public getRecoveryEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRecoveryEntryForAngular__CachedResult === undefined) {
            this.getRecoveryEntryForAngular__CachedResult = null;
            this.getRecoveryEntryForAngular__update();
        }
        return this.getRecoveryEntryForAngular__CachedResult;
    }

    public getRecoveryEntryForAngular__update(): void {
        
        Promise.resolve(this.getRecoveryEntryForAngular(
            this.createDomainObserverRegisterFunction('getRecoveryEntryForAngular__update' + this.computeHash([]), () => this.getRecoveryEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRecoveryEntryForAngular__update' + this.computeHash([]), () => this.getRecoveryEntryForAngular__update())
        )).then(__v => this.getRecoveryEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRecoveryEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getRecoveryEntry(__regObsToDomainObj, __regObsToStateVar), "_recoveryEntry");
    }

    public notifyRecoveryEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_recoveryEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getRecoveryEntryForAngular__update();
    }

    public setRecoveryEntry(val: string) {
        this._recoveryEntrySetExternally = true;
        this._recoveryEntry = val;
        this.notifyRecoveryEntryObservers();
    }

    setRecoveryEntryInternal(val: string) {
        this._recoveryEntry = val;
    }

    public getRedEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._redEntry;
    }

    private getRedEntryForAngular__CachedResult: string = undefined;
    public getRedEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRedEntryForAngular__CachedResult === undefined) {
            this.getRedEntryForAngular__CachedResult = null;
            this.getRedEntryForAngular__update();
        }
        return this.getRedEntryForAngular__CachedResult;
    }

    public getRedEntryForAngular__update(): void {
        
        Promise.resolve(this.getRedEntryForAngular(
            this.createDomainObserverRegisterFunction('getRedEntryForAngular__update' + this.computeHash([]), () => this.getRedEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRedEntryForAngular__update' + this.computeHash([]), () => this.getRedEntryForAngular__update())
        )).then(__v => this.getRedEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRedEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getRedEntry(__regObsToDomainObj, __regObsToStateVar), "_redEntry");
    }

    public notifyRedEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_redEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getRedEntryForAngular__update();
    }

    public setRedEntry(val: string) {
        this._redEntrySetExternally = true;
        this._redEntry = val;
        this.notifyRedEntryObservers();
    }

    setRedEntryInternal(val: string) {
        this._redEntry = val;
    }

    public getBlueEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._blueEntry;
    }

    private getBlueEntryForAngular__CachedResult: string = undefined;
    public getBlueEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBlueEntryForAngular__CachedResult === undefined) {
            this.getBlueEntryForAngular__CachedResult = null;
            this.getBlueEntryForAngular__update();
        }
        return this.getBlueEntryForAngular__CachedResult;
    }

    public getBlueEntryForAngular__update(): void {
        
        Promise.resolve(this.getBlueEntryForAngular(
            this.createDomainObserverRegisterFunction('getBlueEntryForAngular__update' + this.computeHash([]), () => this.getBlueEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBlueEntryForAngular__update' + this.computeHash([]), () => this.getBlueEntryForAngular__update())
        )).then(__v => this.getBlueEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBlueEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getBlueEntry(__regObsToDomainObj, __regObsToStateVar), "_blueEntry");
    }

    public notifyBlueEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_blueEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getBlueEntryForAngular__update();
    }

    public setBlueEntry(val: string) {
        this._blueEntrySetExternally = true;
        this._blueEntry = val;
        this.notifyBlueEntryObservers();
    }

    setBlueEntryInternal(val: string) {
        this._blueEntry = val;
    }

    public getOrderEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._orderEntry;
    }

    private getOrderEntryForAngular__CachedResult: string = undefined;
    public getOrderEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOrderEntryForAngular__CachedResult === undefined) {
            this.getOrderEntryForAngular__CachedResult = null;
            this.getOrderEntryForAngular__update();
        }
        return this.getOrderEntryForAngular__CachedResult;
    }

    public getOrderEntryForAngular__update(): void {
        
        Promise.resolve(this.getOrderEntryForAngular(
            this.createDomainObserverRegisterFunction('getOrderEntryForAngular__update' + this.computeHash([]), () => this.getOrderEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOrderEntryForAngular__update' + this.computeHash([]), () => this.getOrderEntryForAngular__update())
        )).then(__v => this.getOrderEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOrderEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getOrderEntry(__regObsToDomainObj, __regObsToStateVar), "_orderEntry");
    }

    public notifyOrderEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_orderEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getOrderEntryForAngular__update();
    }

    public setOrderEntry(val: string) {
        this._orderEntrySetExternally = true;
        this._orderEntry = val;
        this.notifyOrderEntryObservers();
    }

    setOrderEntryInternal(val: string) {
        this._orderEntry = val;
    }

    public getSeedEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._seedEntry;
    }

    private getSeedEntryForAngular__CachedResult: string = undefined;
    public getSeedEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSeedEntryForAngular__CachedResult === undefined) {
            this.getSeedEntryForAngular__CachedResult = null;
            this.getSeedEntryForAngular__update();
        }
        return this.getSeedEntryForAngular__CachedResult;
    }

    public getSeedEntryForAngular__update(): void {
        
        Promise.resolve(this.getSeedEntryForAngular(
            this.createDomainObserverRegisterFunction('getSeedEntryForAngular__update' + this.computeHash([]), () => this.getSeedEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSeedEntryForAngular__update' + this.computeHash([]), () => this.getSeedEntryForAngular__update())
        )).then(__v => this.getSeedEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSeedEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSeedEntry(__regObsToDomainObj, __regObsToStateVar), "_seedEntry");
    }

    public notifySeedEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_seedEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getSeedEntryForAngular__update();
    }

    public setSeedEntry(val: string) {
        this._seedEntrySetExternally = true;
        this._seedEntry = val;
        this.notifySeedEntryObservers();
    }

    setSeedEntryInternal(val: string) {
        this._seedEntry = val;
    }

    public isVerboseLog(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._verboseLog;
    }

    private isVerboseLogForAngular__CachedResult: boolean = undefined;
    public isVerboseLogForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isVerboseLogForAngular__CachedResult === undefined) {
            this.isVerboseLogForAngular__CachedResult = null;
            this.isVerboseLogForAngular__update();
        }
        return this.isVerboseLogForAngular__CachedResult;
    }

    public isVerboseLogForAngular__update(): void {
        
        Promise.resolve(this.isVerboseLogForAngular(
            this.createDomainObserverRegisterFunction('isVerboseLogForAngular__update' + this.computeHash([]), () => this.isVerboseLogForAngular__update()),
            this.createStateVarObserverRegisterFunction('isVerboseLogForAngular__update' + this.computeHash([]), () => this.isVerboseLogForAngular__update())
        )).then(__v => this.isVerboseLogForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isVerboseLogForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isVerboseLog(__regObsToDomainObj, __regObsToStateVar), "_verboseLog");
    }

    public notifyVerboseLogObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_verboseLog", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.isVerboseLogForAngular__update();
    }

    public setVerboseLog(val: boolean) {
        this._verboseLogSetExternally = true;
        this._verboseLog = val;
        this.notifyVerboseLogObservers();
    }

    setVerboseLogInternal(val: boolean) {
        this._verboseLog = val;
    }

    public getMessageText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._messageText;
    }

    private getMessageTextForAngular__CachedResult: string = undefined;
    public getMessageTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMessageTextForAngular__CachedResult === undefined) {
            this.getMessageTextForAngular__CachedResult = null;
            this.getMessageTextForAngular__update();
        }
        return this.getMessageTextForAngular__CachedResult;
    }

    public getMessageTextForAngular__update(): void {
        
        Promise.resolve(this.getMessageTextForAngular(
            this.createDomainObserverRegisterFunction('getMessageTextForAngular__update' + this.computeHash([]), () => this.getMessageTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMessageTextForAngular__update' + this.computeHash([]), () => this.getMessageTextForAngular__update())
        )).then(__v => this.getMessageTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMessageTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMessageText(__regObsToDomainObj, __regObsToStateVar), "_messageText");
    }

    public notifyMessageTextObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_messageText", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getMessageTextForAngular__update();
    }

    public setMessageText(val: string) {
        this._messageTextSetExternally = true;
        this._messageText = val;
        this.notifyMessageTextObservers();
    }

    setMessageTextInternal(val: string) {
        this._messageText = val;
    }

    public getFilterEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._filterEntry;
    }

    private getFilterEntryForAngular__CachedResult: string = undefined;
    public getFilterEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFilterEntryForAngular__CachedResult === undefined) {
            this.getFilterEntryForAngular__CachedResult = null;
            this.getFilterEntryForAngular__update();
        }
        return this.getFilterEntryForAngular__CachedResult;
    }

    public getFilterEntryForAngular__update(): void {
        
        Promise.resolve(this.getFilterEntryForAngular(
            this.createDomainObserverRegisterFunction('getFilterEntryForAngular__update' + this.computeHash([]), () => this.getFilterEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFilterEntryForAngular__update' + this.computeHash([]), () => this.getFilterEntryForAngular__update())
        )).then(__v => this.getFilterEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFilterEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getFilterEntry(__regObsToDomainObj, __regObsToStateVar), "_filterEntry");
    }

    public notifyFilterEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_filterEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getFilterEntryForAngular__update();
    }

    public setFilterEntry(val: string) {
        this._filterEntrySetExternally = true;
        this._filterEntry = val;
        this.notifyFilterEntryObservers();
    }

    setFilterEntryInternal(val: string) {
        this._filterEntry = val;
    }

    public getSortEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._sortEntry;
    }

    private getSortEntryForAngular__CachedResult: string = undefined;
    public getSortEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortEntryForAngular__CachedResult === undefined) {
            this.getSortEntryForAngular__CachedResult = null;
            this.getSortEntryForAngular__update();
        }
        return this.getSortEntryForAngular__CachedResult;
    }

    public getSortEntryForAngular__update(): void {
        
        Promise.resolve(this.getSortEntryForAngular(
            this.createDomainObserverRegisterFunction('getSortEntryForAngular__update' + this.computeHash([]), () => this.getSortEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortEntryForAngular__update' + this.computeHash([]), () => this.getSortEntryForAngular__update())
        )).then(__v => this.getSortEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSortEntry(__regObsToDomainObj, __regObsToStateVar), "_sortEntry");
    }

    public notifySortEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_sortEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getSortEntryForAngular__update();
    }

    public setSortEntry(val: string) {
        this._sortEntrySetExternally = true;
        this._sortEntry = val;
        this.notifySortEntryObservers();
    }

    setSortEntryInternal(val: string) {
        this._sortEntry = val;
    }

    public getDirectionEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._directionEntry;
    }

    private getDirectionEntryForAngular__CachedResult: string = undefined;
    public getDirectionEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDirectionEntryForAngular__CachedResult === undefined) {
            this.getDirectionEntryForAngular__CachedResult = null;
            this.getDirectionEntryForAngular__update();
        }
        return this.getDirectionEntryForAngular__CachedResult;
    }

    public getDirectionEntryForAngular__update(): void {
        
        Promise.resolve(this.getDirectionEntryForAngular(
            this.createDomainObserverRegisterFunction('getDirectionEntryForAngular__update' + this.computeHash([]), () => this.getDirectionEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDirectionEntryForAngular__update' + this.computeHash([]), () => this.getDirectionEntryForAngular__update())
        )).then(__v => this.getDirectionEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDirectionEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDirectionEntry(__regObsToDomainObj, __regObsToStateVar), "_directionEntry");
    }

    public notifyDirectionEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_directionEntry", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getDirectionEntryForAngular__update();
    }

    public setDirectionEntry(val: string) {
        this._directionEntrySetExternally = true;
        this._directionEntry = val;
        this.notifyDirectionEntryObservers();
    }

    setDirectionEntryInternal(val: string) {
        this._directionEntry = val;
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

    public getSelectedRunId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._selectedRunId;
    }

    private getSelectedRunIdForAngular__CachedResult: string = undefined;
    public getSelectedRunIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSelectedRunIdForAngular__CachedResult === undefined) {
            this.getSelectedRunIdForAngular__CachedResult = null;
            this.getSelectedRunIdForAngular__update();
        }
        return this.getSelectedRunIdForAngular__CachedResult;
    }

    public getSelectedRunIdForAngular__update(): void {
        
        Promise.resolve(this.getSelectedRunIdForAngular(
            this.createDomainObserverRegisterFunction('getSelectedRunIdForAngular__update' + this.computeHash([]), () => this.getSelectedRunIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSelectedRunIdForAngular__update' + this.computeHash([]), () => this.getSelectedRunIdForAngular__update())
        )).then(__v => this.getSelectedRunIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSelectedRunIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSelectedRunId(__regObsToDomainObj, __regObsToStateVar), "_selectedRunId");
    }

    public notifySelectedRunIdObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_selectedRunId", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getSelectedRunIdForAngular__update();
    }

    public setSelectedRunId(val: string) {
        this._selectedRunIdSetExternally = true;
        this._selectedRunId = val;
        this.notifySelectedRunIdObservers();
    }

    setSelectedRunIdInternal(val: string) {
        this._selectedRunId = val;
    }

    public getPageHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation Overview";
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

    public getPageHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getPageHeadingSizeForAngular__CachedResult: string = undefined;
    public getPageHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingSizeForAngular__CachedResult === undefined) {
            this.getPageHeadingSizeForAngular__CachedResult = null;
            this.getPageHeadingSizeForAngular__update();
        }
        return this.getPageHeadingSizeForAngular__CachedResult;
    }

    public getPageHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingSizeForAngular__update' + this.computeHash([]), () => this.getPageHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingSizeForAngular__update' + this.computeHash([]), () => this.getPageHeadingSizeForAngular__update())
        )).then(__v => this.getPageHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getPageHeadingWeightForAngular__CachedResult: string = undefined;
    public getPageHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingWeightForAngular__CachedResult === undefined) {
            this.getPageHeadingWeightForAngular__CachedResult = null;
            this.getPageHeadingWeightForAngular__update();
        }
        return this.getPageHeadingWeightForAngular__CachedResult;
    }

    public getPageHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingWeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingWeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingWeightForAngular__update())
        )).then(__v => this.getPageHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPageHeadingHeightForAngular__CachedResult: string = undefined;
    public getPageHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingHeightForAngular__CachedResult === undefined) {
            this.getPageHeadingHeightForAngular__CachedResult = null;
            this.getPageHeadingHeightForAngular__update();
        }
        return this.getPageHeadingHeightForAngular__CachedResult;
    }

    public getPageHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingHeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingHeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingHeightForAngular__update())
        )).then(__v => this.getPageHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNewRunHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "New run";
        return val_$;
    }

    private getNewRunHeadingValueForAngular__CachedResult: string = undefined;
    public getNewRunHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNewRunHeadingValueForAngular__CachedResult === undefined) {
            this.getNewRunHeadingValueForAngular__CachedResult = null;
            this.getNewRunHeadingValueForAngular__update();
        }
        return this.getNewRunHeadingValueForAngular__CachedResult;
    }

    public getNewRunHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getNewRunHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getNewRunHeadingValueForAngular__update' + this.computeHash([]), () => this.getNewRunHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNewRunHeadingValueForAngular__update' + this.computeHash([]), () => this.getNewRunHeadingValueForAngular__update())
        )).then(__v => this.getNewRunHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNewRunHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNewRunHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNewRunHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.4rem";
        return val_$;
    }

    private getNewRunHeadingSizeForAngular__CachedResult: string = undefined;
    public getNewRunHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNewRunHeadingSizeForAngular__CachedResult === undefined) {
            this.getNewRunHeadingSizeForAngular__CachedResult = null;
            this.getNewRunHeadingSizeForAngular__update();
        }
        return this.getNewRunHeadingSizeForAngular__CachedResult;
    }

    public getNewRunHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getNewRunHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getNewRunHeadingSizeForAngular__update' + this.computeHash([]), () => this.getNewRunHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNewRunHeadingSizeForAngular__update' + this.computeHash([]), () => this.getNewRunHeadingSizeForAngular__update())
        )).then(__v => this.getNewRunHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNewRunHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNewRunHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNewRunHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getNewRunHeadingWeightForAngular__CachedResult: string = undefined;
    public getNewRunHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNewRunHeadingWeightForAngular__CachedResult === undefined) {
            this.getNewRunHeadingWeightForAngular__CachedResult = null;
            this.getNewRunHeadingWeightForAngular__update();
        }
        return this.getNewRunHeadingWeightForAngular__CachedResult;
    }

    public getNewRunHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getNewRunHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getNewRunHeadingWeightForAngular__update' + this.computeHash([]), () => this.getNewRunHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNewRunHeadingWeightForAngular__update' + this.computeHash([]), () => this.getNewRunHeadingWeightForAngular__update())
        )).then(__v => this.getNewRunHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNewRunHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNewRunHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNewRunHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getNewRunHeadingHeightForAngular__CachedResult: string = undefined;
    public getNewRunHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNewRunHeadingHeightForAngular__CachedResult === undefined) {
            this.getNewRunHeadingHeightForAngular__CachedResult = null;
            this.getNewRunHeadingHeightForAngular__update();
        }
        return this.getNewRunHeadingHeightForAngular__CachedResult;
    }

    public getNewRunHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getNewRunHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getNewRunHeadingHeightForAngular__update' + this.computeHash([]), () => this.getNewRunHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNewRunHeadingHeightForAngular__update' + this.computeHash([]), () => this.getNewRunHeadingHeightForAngular__update())
        )).then(__v => this.getNewRunHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNewRunHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNewRunHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public nameEdited(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: any) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getNameInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Name";
        return val_$;
    }

    private getNameInputLabelTextForAngular__CachedResult: string = undefined;
    public getNameInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameInputLabelTextForAngular__CachedResult === undefined) {
            this.getNameInputLabelTextForAngular__CachedResult = null;
            this.getNameInputLabelTextForAngular__update();
        }
        return this.getNameInputLabelTextForAngular__CachedResult;
    }

    public getNameInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getNameInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getNameInputLabelTextForAngular__update' + this.computeHash([]), () => this.getNameInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameInputLabelTextForAngular__update' + this.computeHash([]), () => this.getNameInputLabelTextForAngular__update())
        )).then(__v => this.getNameInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNameInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getNameEntry(__regObsToDomainObj, __regObsToStateVar), "_nameEntry");
        return val_$;
    }

    private getNameInputEntryForAngular__CachedResult: string = undefined;
    public getNameInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameInputEntryForAngular__CachedResult === undefined) {
            this.getNameInputEntryForAngular__CachedResult = null;
            this.getNameInputEntryForAngular__update();
        }
        return this.getNameInputEntryForAngular__CachedResult;
    }

    public getNameInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getNameInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getNameInputEntryForAngular__update' + this.computeHash([]), () => this.getNameInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameInputEntryForAngular__update' + this.computeHash([]), () => this.getNameInputEntryForAngular__update())
        )).then(__v => this.getNameInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertNameInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setNameInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertNameInputEntry(conv_val_$);
        this.setNameEntry(val_$);
    }

    public nameInputKeyRelease(event_$: any) {
        if (this.nameEdited() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.nameEdited());
        }
    }

    public getSpeedOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return null;
    }

    public getSpeedInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Speed modifier";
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

    public async getSpeedInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getSpeedOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSpeedInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getSpeedInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedInputOptionsForAngular__CachedResult === undefined) {
            this.getSpeedInputOptionsForAngular__CachedResult = null;
            this.getSpeedInputOptionsForAngular__update();
        }
        return this.getSpeedInputOptionsForAngular__CachedResult;
    }

    public getSpeedInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getSpeedInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getSpeedInputOptionsForAngular__update' + this.computeHash([]), () => this.getSpeedInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedInputOptionsForAngular__update' + this.computeHash([]), () => this.getSpeedInputOptionsForAngular__update())
        )).then(__v => this.getSpeedInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSpeedInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSpeedInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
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

    public getFullRunInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Full run (all six machines)";
        return val_$;
    }

    private getFullRunInputLabelTextForAngular__CachedResult: string = undefined;
    public getFullRunInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFullRunInputLabelTextForAngular__CachedResult === undefined) {
            this.getFullRunInputLabelTextForAngular__CachedResult = null;
            this.getFullRunInputLabelTextForAngular__update();
        }
        return this.getFullRunInputLabelTextForAngular__CachedResult;
    }

    public getFullRunInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getFullRunInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getFullRunInputLabelTextForAngular__update' + this.computeHash([]), () => this.getFullRunInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFullRunInputLabelTextForAngular__update' + this.computeHash([]), () => this.getFullRunInputLabelTextForAngular__update())
        )).then(__v => this.getFullRunInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFullRunInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFullRunInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFullRunInputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFullRun(__regObsToDomainObj, __regObsToStateVar), "_fullRun");
        return val_$;
    }

    private getFullRunInputCheckedForAngular__CachedResult: boolean = undefined;
    public getFullRunInputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFullRunInputCheckedForAngular__CachedResult === undefined) {
            this.getFullRunInputCheckedForAngular__CachedResult = null;
            this.getFullRunInputCheckedForAngular__update();
        }
        return this.getFullRunInputCheckedForAngular__CachedResult;
    }

    public getFullRunInputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getFullRunInputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getFullRunInputCheckedForAngular__update' + this.computeHash([]), () => this.getFullRunInputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFullRunInputCheckedForAngular__update' + this.computeHash([]), () => this.getFullRunInputCheckedForAngular__update())
        )).then(__v => this.getFullRunInputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFullRunInputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getFullRunInputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFullRunInputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setFullRunInputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertFullRunInputChecked(conv_val_$);
        this.setFullRun(val_$);
    }

    public getSortingLineInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "sortingLine";
        return val_$;
    }

    private getSortingLineInputLabelTextForAngular__CachedResult: string = undefined;
    public getSortingLineInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineInputLabelTextForAngular__CachedResult === undefined) {
            this.getSortingLineInputLabelTextForAngular__CachedResult = null;
            this.getSortingLineInputLabelTextForAngular__update();
        }
        return this.getSortingLineInputLabelTextForAngular__CachedResult;
    }

    public getSortingLineInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineInputLabelTextForAngular__update' + this.computeHash([]), () => this.getSortingLineInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineInputLabelTextForAngular__update' + this.computeHash([]), () => this.getSortingLineInputLabelTextForAngular__update())
        )).then(__v => this.getSortingLineInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLineInputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isUseSortingLine(__regObsToDomainObj, __regObsToStateVar), "_useSortingLine");
        return val_$;
    }

    private getSortingLineInputCheckedForAngular__CachedResult: boolean = undefined;
    public getSortingLineInputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineInputCheckedForAngular__CachedResult === undefined) {
            this.getSortingLineInputCheckedForAngular__CachedResult = null;
            this.getSortingLineInputCheckedForAngular__update();
        }
        return this.getSortingLineInputCheckedForAngular__CachedResult;
    }

    public getSortingLineInputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineInputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineInputCheckedForAngular__update' + this.computeHash([]), () => this.getSortingLineInputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineInputCheckedForAngular__update' + this.computeHash([]), () => this.getSortingLineInputCheckedForAngular__update())
        )).then(__v => this.getSortingLineInputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineInputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getSortingLineInputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSortingLineInputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setSortingLineInputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertSortingLineInputChecked(conv_val_$);
        this.setUseSortingLine(val_$);
    }

    public getSortingLineInputDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFullRun(__regObsToDomainObj, __regObsToStateVar), "_fullRun");
        return val_$;
    }

    private getSortingLineInputDisabledForAngular__CachedResult: boolean = undefined;
    public getSortingLineInputDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineInputDisabledForAngular__CachedResult === undefined) {
            this.getSortingLineInputDisabledForAngular__CachedResult = null;
            this.getSortingLineInputDisabledForAngular__update();
        }
        return this.getSortingLineInputDisabledForAngular__CachedResult;
    }

    public getSortingLineInputDisabledForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineInputDisabledForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineInputDisabledForAngular__update' + this.computeHash([]), () => this.getSortingLineInputDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineInputDisabledForAngular__update' + this.computeHash([]), () => this.getSortingLineInputDisabledForAngular__update())
        )).then(__v => this.getSortingLineInputDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineInputDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getSortingLineInputDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper1InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "vacuumGripper-1";
        return val_$;
    }

    private getVacuumGripper1InputLabelTextForAngular__CachedResult: string = undefined;
    public getVacuumGripper1InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1InputLabelTextForAngular__CachedResult === undefined) {
            this.getVacuumGripper1InputLabelTextForAngular__CachedResult = null;
            this.getVacuumGripper1InputLabelTextForAngular__update();
        }
        return this.getVacuumGripper1InputLabelTextForAngular__CachedResult;
    }

    public getVacuumGripper1InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper1InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper1InputLabelTextForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1InputLabelTextForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1InputLabelTextForAngular__update())
        )).then(__v => this.getVacuumGripper1InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper1InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper1InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper1InputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isUseVacuumGripper1(__regObsToDomainObj, __regObsToStateVar), "_useVacuumGripper1");
        return val_$;
    }

    private getVacuumGripper1InputCheckedForAngular__CachedResult: boolean = undefined;
    public getVacuumGripper1InputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1InputCheckedForAngular__CachedResult === undefined) {
            this.getVacuumGripper1InputCheckedForAngular__CachedResult = null;
            this.getVacuumGripper1InputCheckedForAngular__update();
        }
        return this.getVacuumGripper1InputCheckedForAngular__CachedResult;
    }

    public getVacuumGripper1InputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper1InputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper1InputCheckedForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1InputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1InputCheckedForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1InputCheckedForAngular__update())
        )).then(__v => this.getVacuumGripper1InputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper1InputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getVacuumGripper1InputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertVacuumGripper1InputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setVacuumGripper1InputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertVacuumGripper1InputChecked(conv_val_$);
        this.setUseVacuumGripper1(val_$);
    }

    public getVacuumGripper1InputDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFullRun(__regObsToDomainObj, __regObsToStateVar), "_fullRun");
        return val_$;
    }

    private getVacuumGripper1InputDisabledForAngular__CachedResult: boolean = undefined;
    public getVacuumGripper1InputDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1InputDisabledForAngular__CachedResult === undefined) {
            this.getVacuumGripper1InputDisabledForAngular__CachedResult = null;
            this.getVacuumGripper1InputDisabledForAngular__update();
        }
        return this.getVacuumGripper1InputDisabledForAngular__CachedResult;
    }

    public getVacuumGripper1InputDisabledForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper1InputDisabledForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper1InputDisabledForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1InputDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1InputDisabledForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1InputDisabledForAngular__update())
        )).then(__v => this.getVacuumGripper1InputDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper1InputDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getVacuumGripper1InputDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBeltInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "conveyorBelt";
        return val_$;
    }

    private getConveyorBeltInputLabelTextForAngular__CachedResult: string = undefined;
    public getConveyorBeltInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltInputLabelTextForAngular__CachedResult === undefined) {
            this.getConveyorBeltInputLabelTextForAngular__CachedResult = null;
            this.getConveyorBeltInputLabelTextForAngular__update();
        }
        return this.getConveyorBeltInputLabelTextForAngular__CachedResult;
    }

    public getConveyorBeltInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltInputLabelTextForAngular__update' + this.computeHash([]), () => this.getConveyorBeltInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltInputLabelTextForAngular__update' + this.computeHash([]), () => this.getConveyorBeltInputLabelTextForAngular__update())
        )).then(__v => this.getConveyorBeltInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBeltInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBeltInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBeltInputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isUseConveyorBelt(__regObsToDomainObj, __regObsToStateVar), "_useConveyorBelt");
        return val_$;
    }

    private getConveyorBeltInputCheckedForAngular__CachedResult: boolean = undefined;
    public getConveyorBeltInputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltInputCheckedForAngular__CachedResult === undefined) {
            this.getConveyorBeltInputCheckedForAngular__CachedResult = null;
            this.getConveyorBeltInputCheckedForAngular__update();
        }
        return this.getConveyorBeltInputCheckedForAngular__CachedResult;
    }

    public getConveyorBeltInputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltInputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltInputCheckedForAngular__update' + this.computeHash([]), () => this.getConveyorBeltInputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltInputCheckedForAngular__update' + this.computeHash([]), () => this.getConveyorBeltInputCheckedForAngular__update())
        )).then(__v => this.getConveyorBeltInputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBeltInputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getConveyorBeltInputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertConveyorBeltInputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setConveyorBeltInputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertConveyorBeltInputChecked(conv_val_$);
        this.setUseConveyorBelt(val_$);
    }

    public getConveyorBeltInputDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFullRun(__regObsToDomainObj, __regObsToStateVar), "_fullRun");
        return val_$;
    }

    private getConveyorBeltInputDisabledForAngular__CachedResult: boolean = undefined;
    public getConveyorBeltInputDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltInputDisabledForAngular__CachedResult === undefined) {
            this.getConveyorBeltInputDisabledForAngular__CachedResult = null;
            this.getConveyorBeltInputDisabledForAngular__update();
        }
        return this.getConveyorBeltInputDisabledForAngular__CachedResult;
    }

    public getConveyorBeltInputDisabledForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltInputDisabledForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltInputDisabledForAngular__update' + this.computeHash([]), () => this.getConveyorBeltInputDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltInputDisabledForAngular__update' + this.computeHash([]), () => this.getConveyorBeltInputDisabledForAngular__update())
        )).then(__v => this.getConveyorBeltInputDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBeltInputDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getConveyorBeltInputDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper2InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "vacuumGripper-2";
        return val_$;
    }

    private getVacuumGripper2InputLabelTextForAngular__CachedResult: string = undefined;
    public getVacuumGripper2InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2InputLabelTextForAngular__CachedResult === undefined) {
            this.getVacuumGripper2InputLabelTextForAngular__CachedResult = null;
            this.getVacuumGripper2InputLabelTextForAngular__update();
        }
        return this.getVacuumGripper2InputLabelTextForAngular__CachedResult;
    }

    public getVacuumGripper2InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper2InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper2InputLabelTextForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2InputLabelTextForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2InputLabelTextForAngular__update())
        )).then(__v => this.getVacuumGripper2InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper2InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper2InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper2InputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isUseVacuumGripper2(__regObsToDomainObj, __regObsToStateVar), "_useVacuumGripper2");
        return val_$;
    }

    private getVacuumGripper2InputCheckedForAngular__CachedResult: boolean = undefined;
    public getVacuumGripper2InputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2InputCheckedForAngular__CachedResult === undefined) {
            this.getVacuumGripper2InputCheckedForAngular__CachedResult = null;
            this.getVacuumGripper2InputCheckedForAngular__update();
        }
        return this.getVacuumGripper2InputCheckedForAngular__CachedResult;
    }

    public getVacuumGripper2InputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper2InputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper2InputCheckedForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2InputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2InputCheckedForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2InputCheckedForAngular__update())
        )).then(__v => this.getVacuumGripper2InputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper2InputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getVacuumGripper2InputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertVacuumGripper2InputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setVacuumGripper2InputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertVacuumGripper2InputChecked(conv_val_$);
        this.setUseVacuumGripper2(val_$);
    }

    public getVacuumGripper2InputDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFullRun(__regObsToDomainObj, __regObsToStateVar), "_fullRun");
        return val_$;
    }

    private getVacuumGripper2InputDisabledForAngular__CachedResult: boolean = undefined;
    public getVacuumGripper2InputDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2InputDisabledForAngular__CachedResult === undefined) {
            this.getVacuumGripper2InputDisabledForAngular__CachedResult = null;
            this.getVacuumGripper2InputDisabledForAngular__update();
        }
        return this.getVacuumGripper2InputDisabledForAngular__CachedResult;
    }

    public getVacuumGripper2InputDisabledForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper2InputDisabledForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper2InputDisabledForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2InputDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2InputDisabledForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2InputDisabledForAngular__update())
        )).then(__v => this.getVacuumGripper2InputDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper2InputDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getVacuumGripper2InputDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessingInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "multiProcessing";
        return val_$;
    }

    private getMultiProcessingInputLabelTextForAngular__CachedResult: string = undefined;
    public getMultiProcessingInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingInputLabelTextForAngular__CachedResult === undefined) {
            this.getMultiProcessingInputLabelTextForAngular__CachedResult = null;
            this.getMultiProcessingInputLabelTextForAngular__update();
        }
        return this.getMultiProcessingInputLabelTextForAngular__CachedResult;
    }

    public getMultiProcessingInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingInputLabelTextForAngular__update' + this.computeHash([]), () => this.getMultiProcessingInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingInputLabelTextForAngular__update' + this.computeHash([]), () => this.getMultiProcessingInputLabelTextForAngular__update())
        )).then(__v => this.getMultiProcessingInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessingInputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isUseMultiProcessing(__regObsToDomainObj, __regObsToStateVar), "_useMultiProcessing");
        return val_$;
    }

    private getMultiProcessingInputCheckedForAngular__CachedResult: boolean = undefined;
    public getMultiProcessingInputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingInputCheckedForAngular__CachedResult === undefined) {
            this.getMultiProcessingInputCheckedForAngular__CachedResult = null;
            this.getMultiProcessingInputCheckedForAngular__update();
        }
        return this.getMultiProcessingInputCheckedForAngular__CachedResult;
    }

    public getMultiProcessingInputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingInputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingInputCheckedForAngular__update' + this.computeHash([]), () => this.getMultiProcessingInputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingInputCheckedForAngular__update' + this.computeHash([]), () => this.getMultiProcessingInputCheckedForAngular__update())
        )).then(__v => this.getMultiProcessingInputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingInputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getMultiProcessingInputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMultiProcessingInputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setMultiProcessingInputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertMultiProcessingInputChecked(conv_val_$);
        this.setUseMultiProcessing(val_$);
    }

    public getMultiProcessingInputDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFullRun(__regObsToDomainObj, __regObsToStateVar), "_fullRun");
        return val_$;
    }

    private getMultiProcessingInputDisabledForAngular__CachedResult: boolean = undefined;
    public getMultiProcessingInputDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingInputDisabledForAngular__CachedResult === undefined) {
            this.getMultiProcessingInputDisabledForAngular__CachedResult = null;
            this.getMultiProcessingInputDisabledForAngular__update();
        }
        return this.getMultiProcessingInputDisabledForAngular__CachedResult;
    }

    public getMultiProcessingInputDisabledForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingInputDisabledForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingInputDisabledForAngular__update' + this.computeHash([]), () => this.getMultiProcessingInputDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingInputDisabledForAngular__update' + this.computeHash([]), () => this.getMultiProcessingInputDisabledForAngular__update())
        )).then(__v => this.getMultiProcessingInputDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingInputDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getMultiProcessingInputDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "highBay";
        return val_$;
    }

    private getHighBayInputLabelTextForAngular__CachedResult: string = undefined;
    public getHighBayInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayInputLabelTextForAngular__CachedResult === undefined) {
            this.getHighBayInputLabelTextForAngular__CachedResult = null;
            this.getHighBayInputLabelTextForAngular__update();
        }
        return this.getHighBayInputLabelTextForAngular__CachedResult;
    }

    public getHighBayInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getHighBayInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getHighBayInputLabelTextForAngular__update' + this.computeHash([]), () => this.getHighBayInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayInputLabelTextForAngular__update' + this.computeHash([]), () => this.getHighBayInputLabelTextForAngular__update())
        )).then(__v => this.getHighBayInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayInputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isUseHighBay(__regObsToDomainObj, __regObsToStateVar), "_useHighBay");
        return val_$;
    }

    private getHighBayInputCheckedForAngular__CachedResult: boolean = undefined;
    public getHighBayInputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayInputCheckedForAngular__CachedResult === undefined) {
            this.getHighBayInputCheckedForAngular__CachedResult = null;
            this.getHighBayInputCheckedForAngular__update();
        }
        return this.getHighBayInputCheckedForAngular__CachedResult;
    }

    public getHighBayInputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getHighBayInputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getHighBayInputCheckedForAngular__update' + this.computeHash([]), () => this.getHighBayInputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayInputCheckedForAngular__update' + this.computeHash([]), () => this.getHighBayInputCheckedForAngular__update())
        )).then(__v => this.getHighBayInputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayInputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getHighBayInputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertHighBayInputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setHighBayInputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertHighBayInputChecked(conv_val_$);
        this.setUseHighBay(val_$);
    }

    public getHighBayInputDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFullRun(__regObsToDomainObj, __regObsToStateVar), "_fullRun");
        return val_$;
    }

    private getHighBayInputDisabledForAngular__CachedResult: boolean = undefined;
    public getHighBayInputDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayInputDisabledForAngular__CachedResult === undefined) {
            this.getHighBayInputDisabledForAngular__CachedResult = null;
            this.getHighBayInputDisabledForAngular__update();
        }
        return this.getHighBayInputDisabledForAngular__CachedResult;
    }

    public getHighBayInputDisabledForAngular__update(): void {
        
        Promise.resolve(this.getHighBayInputDisabledForAngular(
            this.createDomainObserverRegisterFunction('getHighBayInputDisabledForAngular__update' + this.computeHash([]), () => this.getHighBayInputDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayInputDisabledForAngular__update' + this.computeHash([]), () => this.getHighBayInputDisabledForAngular__update())
        )).then(__v => this.getHighBayInputDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayInputDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getHighBayInputDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotChoiceColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getSlotChoiceColGapForAngular__CachedResult: string = undefined;
    public getSlotChoiceColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotChoiceColGapForAngular__CachedResult === undefined) {
            this.getSlotChoiceColGapForAngular__CachedResult = null;
            this.getSlotChoiceColGapForAngular__update();
        }
        return this.getSlotChoiceColGapForAngular__CachedResult;
    }

    public getSlotChoiceColGapForAngular__update(): void {
        
        Promise.resolve(this.getSlotChoiceColGapForAngular(
            this.createDomainObserverRegisterFunction('getSlotChoiceColGapForAngular__update' + this.computeHash([]), () => this.getSlotChoiceColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotChoiceColGapForAngular__update' + this.computeHash([]), () => this.getSlotChoiceColGapForAngular__update())
        )).then(__v => this.getSlotChoiceColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotChoiceColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotChoiceColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotChoiceRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getSlotChoiceRowGapForAngular__CachedResult: string = undefined;
    public getSlotChoiceRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotChoiceRowGapForAngular__CachedResult === undefined) {
            this.getSlotChoiceRowGapForAngular__CachedResult = null;
            this.getSlotChoiceRowGapForAngular__update();
        }
        return this.getSlotChoiceRowGapForAngular__CachedResult;
    }

    public getSlotChoiceRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSlotChoiceRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSlotChoiceRowGapForAngular__update' + this.computeHash([]), () => this.getSlotChoiceRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotChoiceRowGapForAngular__update' + this.computeHash([]), () => this.getSlotChoiceRowGapForAngular__update())
        )).then(__v => this.getSlotChoiceRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotChoiceRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotChoiceRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotChoiceWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getSlotChoiceWrapForAngular__CachedResult: string = undefined;
    public getSlotChoiceWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotChoiceWrapForAngular__CachedResult === undefined) {
            this.getSlotChoiceWrapForAngular__CachedResult = null;
            this.getSlotChoiceWrapForAngular__update();
        }
        return this.getSlotChoiceWrapForAngular__CachedResult;
    }

    public getSlotChoiceWrapForAngular__update(): void {
        
        Promise.resolve(this.getSlotChoiceWrapForAngular(
            this.createDomainObserverRegisterFunction('getSlotChoiceWrapForAngular__update' + this.computeHash([]), () => this.getSlotChoiceWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotChoiceWrapForAngular__update' + this.computeHash([]), () => this.getSlotChoiceWrapForAngular__update())
        )).then(__v => this.getSlotChoiceWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotChoiceWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotChoiceWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotChoiceHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSlotChoiceHeightForAngular__CachedResult: string = undefined;
    public getSlotChoiceHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotChoiceHeightForAngular__CachedResult === undefined) {
            this.getSlotChoiceHeightForAngular__CachedResult = null;
            this.getSlotChoiceHeightForAngular__update();
        }
        return this.getSlotChoiceHeightForAngular__CachedResult;
    }

    public getSlotChoiceHeightForAngular__update(): void {
        
        Promise.resolve(this.getSlotChoiceHeightForAngular(
            this.createDomainObserverRegisterFunction('getSlotChoiceHeightForAngular__update' + this.computeHash([]), () => this.getSlotChoiceHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotChoiceHeightForAngular__update' + this.computeHash([]), () => this.getSlotChoiceHeightForAngular__update())
        )).then(__v => this.getSlotChoiceHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotChoiceHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotChoiceHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorChanceInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Error chance (%)";
        return val_$;
    }

    private getErrorChanceInputLabelTextForAngular__CachedResult: string = undefined;
    public getErrorChanceInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorChanceInputLabelTextForAngular__CachedResult === undefined) {
            this.getErrorChanceInputLabelTextForAngular__CachedResult = null;
            this.getErrorChanceInputLabelTextForAngular__update();
        }
        return this.getErrorChanceInputLabelTextForAngular__CachedResult;
    }

    public getErrorChanceInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getErrorChanceInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getErrorChanceInputLabelTextForAngular__update' + this.computeHash([]), () => this.getErrorChanceInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorChanceInputLabelTextForAngular__update' + this.computeHash([]), () => this.getErrorChanceInputLabelTextForAngular__update())
        )).then(__v => this.getErrorChanceInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorChanceInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorChanceInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorChanceInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getErrorChanceInputWidthForAngular__CachedResult: string = undefined;
    public getErrorChanceInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorChanceInputWidthForAngular__CachedResult === undefined) {
            this.getErrorChanceInputWidthForAngular__CachedResult = null;
            this.getErrorChanceInputWidthForAngular__update();
        }
        return this.getErrorChanceInputWidthForAngular__CachedResult;
    }

    public getErrorChanceInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getErrorChanceInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getErrorChanceInputWidthForAngular__update' + this.computeHash([]), () => this.getErrorChanceInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorChanceInputWidthForAngular__update' + this.computeHash([]), () => this.getErrorChanceInputWidthForAngular__update())
        )).then(__v => this.getErrorChanceInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorChanceInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorChanceInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorChanceInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getErrorChanceEntry(__regObsToDomainObj, __regObsToStateVar), "_errorChanceEntry");
        return val_$;
    }

    private getErrorChanceInputEntryForAngular__CachedResult: string = undefined;
    public getErrorChanceInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorChanceInputEntryForAngular__CachedResult === undefined) {
            this.getErrorChanceInputEntryForAngular__CachedResult = null;
            this.getErrorChanceInputEntryForAngular__update();
        }
        return this.getErrorChanceInputEntryForAngular__CachedResult;
    }

    public getErrorChanceInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getErrorChanceInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getErrorChanceInputEntryForAngular__update' + this.computeHash([]), () => this.getErrorChanceInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorChanceInputEntryForAngular__update' + this.computeHash([]), () => this.getErrorChanceInputEntryForAngular__update())
        )).then(__v => this.getErrorChanceInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorChanceInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorChanceInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertErrorChanceInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setErrorChanceInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertErrorChanceInputEntry(conv_val_$);
        this.setErrorChanceEntry(val_$);
    }

    public getNonRecoverableInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Non-recoverable share (%)";
        return val_$;
    }

    private getNonRecoverableInputLabelTextForAngular__CachedResult: string = undefined;
    public getNonRecoverableInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNonRecoverableInputLabelTextForAngular__CachedResult === undefined) {
            this.getNonRecoverableInputLabelTextForAngular__CachedResult = null;
            this.getNonRecoverableInputLabelTextForAngular__update();
        }
        return this.getNonRecoverableInputLabelTextForAngular__CachedResult;
    }

    public getNonRecoverableInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getNonRecoverableInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getNonRecoverableInputLabelTextForAngular__update' + this.computeHash([]), () => this.getNonRecoverableInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNonRecoverableInputLabelTextForAngular__update' + this.computeHash([]), () => this.getNonRecoverableInputLabelTextForAngular__update())
        )).then(__v => this.getNonRecoverableInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNonRecoverableInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNonRecoverableInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNonRecoverableInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getNonRecoverableInputWidthForAngular__CachedResult: string = undefined;
    public getNonRecoverableInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNonRecoverableInputWidthForAngular__CachedResult === undefined) {
            this.getNonRecoverableInputWidthForAngular__CachedResult = null;
            this.getNonRecoverableInputWidthForAngular__update();
        }
        return this.getNonRecoverableInputWidthForAngular__CachedResult;
    }

    public getNonRecoverableInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getNonRecoverableInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getNonRecoverableInputWidthForAngular__update' + this.computeHash([]), () => this.getNonRecoverableInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNonRecoverableInputWidthForAngular__update' + this.computeHash([]), () => this.getNonRecoverableInputWidthForAngular__update())
        )).then(__v => this.getNonRecoverableInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNonRecoverableInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNonRecoverableInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNonRecoverableInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getNonRecoverableEntry(__regObsToDomainObj, __regObsToStateVar), "_nonRecoverableEntry");
        return val_$;
    }

    private getNonRecoverableInputEntryForAngular__CachedResult: string = undefined;
    public getNonRecoverableInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNonRecoverableInputEntryForAngular__CachedResult === undefined) {
            this.getNonRecoverableInputEntryForAngular__CachedResult = null;
            this.getNonRecoverableInputEntryForAngular__update();
        }
        return this.getNonRecoverableInputEntryForAngular__CachedResult;
    }

    public getNonRecoverableInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getNonRecoverableInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getNonRecoverableInputEntryForAngular__update' + this.computeHash([]), () => this.getNonRecoverableInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNonRecoverableInputEntryForAngular__update' + this.computeHash([]), () => this.getNonRecoverableInputEntryForAngular__update())
        )).then(__v => this.getNonRecoverableInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNonRecoverableInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNonRecoverableInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertNonRecoverableInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setNonRecoverableInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertNonRecoverableInputEntry(conv_val_$);
        this.setNonRecoverableEntry(val_$);
    }

    public getRetriesInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Retries per workpiece";
        return val_$;
    }

    private getRetriesInputLabelTextForAngular__CachedResult: string = undefined;
    public getRetriesInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRetriesInputLabelTextForAngular__CachedResult === undefined) {
            this.getRetriesInputLabelTextForAngular__CachedResult = null;
            this.getRetriesInputLabelTextForAngular__update();
        }
        return this.getRetriesInputLabelTextForAngular__CachedResult;
    }

    public getRetriesInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getRetriesInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getRetriesInputLabelTextForAngular__update' + this.computeHash([]), () => this.getRetriesInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRetriesInputLabelTextForAngular__update' + this.computeHash([]), () => this.getRetriesInputLabelTextForAngular__update())
        )).then(__v => this.getRetriesInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRetriesInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRetriesInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRetriesInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getRetriesInputWidthForAngular__CachedResult: string = undefined;
    public getRetriesInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRetriesInputWidthForAngular__CachedResult === undefined) {
            this.getRetriesInputWidthForAngular__CachedResult = null;
            this.getRetriesInputWidthForAngular__update();
        }
        return this.getRetriesInputWidthForAngular__CachedResult;
    }

    public getRetriesInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getRetriesInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getRetriesInputWidthForAngular__update' + this.computeHash([]), () => this.getRetriesInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRetriesInputWidthForAngular__update' + this.computeHash([]), () => this.getRetriesInputWidthForAngular__update())
        )).then(__v => this.getRetriesInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRetriesInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRetriesInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRetriesInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRetriesEntry(__regObsToDomainObj, __regObsToStateVar), "_retriesEntry");
        return val_$;
    }

    private getRetriesInputEntryForAngular__CachedResult: string = undefined;
    public getRetriesInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRetriesInputEntryForAngular__CachedResult === undefined) {
            this.getRetriesInputEntryForAngular__CachedResult = null;
            this.getRetriesInputEntryForAngular__update();
        }
        return this.getRetriesInputEntryForAngular__CachedResult;
    }

    public getRetriesInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getRetriesInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getRetriesInputEntryForAngular__update' + this.computeHash([]), () => this.getRetriesInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRetriesInputEntryForAngular__update' + this.computeHash([]), () => this.getRetriesInputEntryForAngular__update())
        )).then(__v => this.getRetriesInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRetriesInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRetriesInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertRetriesInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setRetriesInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertRetriesInputEntry(conv_val_$);
        this.setRetriesEntry(val_$);
    }

    public getRecoveryInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Recovery time (s)";
        return val_$;
    }

    private getRecoveryInputLabelTextForAngular__CachedResult: string = undefined;
    public getRecoveryInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRecoveryInputLabelTextForAngular__CachedResult === undefined) {
            this.getRecoveryInputLabelTextForAngular__CachedResult = null;
            this.getRecoveryInputLabelTextForAngular__update();
        }
        return this.getRecoveryInputLabelTextForAngular__CachedResult;
    }

    public getRecoveryInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getRecoveryInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getRecoveryInputLabelTextForAngular__update' + this.computeHash([]), () => this.getRecoveryInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRecoveryInputLabelTextForAngular__update' + this.computeHash([]), () => this.getRecoveryInputLabelTextForAngular__update())
        )).then(__v => this.getRecoveryInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRecoveryInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRecoveryInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRecoveryInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getRecoveryInputWidthForAngular__CachedResult: string = undefined;
    public getRecoveryInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRecoveryInputWidthForAngular__CachedResult === undefined) {
            this.getRecoveryInputWidthForAngular__CachedResult = null;
            this.getRecoveryInputWidthForAngular__update();
        }
        return this.getRecoveryInputWidthForAngular__CachedResult;
    }

    public getRecoveryInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getRecoveryInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getRecoveryInputWidthForAngular__update' + this.computeHash([]), () => this.getRecoveryInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRecoveryInputWidthForAngular__update' + this.computeHash([]), () => this.getRecoveryInputWidthForAngular__update())
        )).then(__v => this.getRecoveryInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRecoveryInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRecoveryInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRecoveryInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRecoveryEntry(__regObsToDomainObj, __regObsToStateVar), "_recoveryEntry");
        return val_$;
    }

    private getRecoveryInputEntryForAngular__CachedResult: string = undefined;
    public getRecoveryInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRecoveryInputEntryForAngular__CachedResult === undefined) {
            this.getRecoveryInputEntryForAngular__CachedResult = null;
            this.getRecoveryInputEntryForAngular__update();
        }
        return this.getRecoveryInputEntryForAngular__CachedResult;
    }

    public getRecoveryInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getRecoveryInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getRecoveryInputEntryForAngular__update' + this.computeHash([]), () => this.getRecoveryInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRecoveryInputEntryForAngular__update' + this.computeHash([]), () => this.getRecoveryInputEntryForAngular__update())
        )).then(__v => this.getRecoveryInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRecoveryInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRecoveryInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertRecoveryInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setRecoveryInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertRecoveryInputEntry(conv_val_$);
        this.setRecoveryEntry(val_$);
    }

    public getChanceRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getChanceRowColGapForAngular__CachedResult: string = undefined;
    public getChanceRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChanceRowColGapForAngular__CachedResult === undefined) {
            this.getChanceRowColGapForAngular__CachedResult = null;
            this.getChanceRowColGapForAngular__update();
        }
        return this.getChanceRowColGapForAngular__CachedResult;
    }

    public getChanceRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getChanceRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getChanceRowColGapForAngular__update' + this.computeHash([]), () => this.getChanceRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChanceRowColGapForAngular__update' + this.computeHash([]), () => this.getChanceRowColGapForAngular__update())
        )).then(__v => this.getChanceRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChanceRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChanceRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChanceRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getChanceRowRowGapForAngular__CachedResult: string = undefined;
    public getChanceRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChanceRowRowGapForAngular__CachedResult === undefined) {
            this.getChanceRowRowGapForAngular__CachedResult = null;
            this.getChanceRowRowGapForAngular__update();
        }
        return this.getChanceRowRowGapForAngular__CachedResult;
    }

    public getChanceRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getChanceRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getChanceRowRowGapForAngular__update' + this.computeHash([]), () => this.getChanceRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChanceRowRowGapForAngular__update' + this.computeHash([]), () => this.getChanceRowRowGapForAngular__update())
        )).then(__v => this.getChanceRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChanceRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChanceRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChanceRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getChanceRowWrapForAngular__CachedResult: string = undefined;
    public getChanceRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChanceRowWrapForAngular__CachedResult === undefined) {
            this.getChanceRowWrapForAngular__CachedResult = null;
            this.getChanceRowWrapForAngular__update();
        }
        return this.getChanceRowWrapForAngular__CachedResult;
    }

    public getChanceRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getChanceRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getChanceRowWrapForAngular__update' + this.computeHash([]), () => this.getChanceRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChanceRowWrapForAngular__update' + this.computeHash([]), () => this.getChanceRowWrapForAngular__update())
        )).then(__v => this.getChanceRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChanceRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChanceRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChanceRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getChanceRowHeightForAngular__CachedResult: string = undefined;
    public getChanceRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChanceRowHeightForAngular__CachedResult === undefined) {
            this.getChanceRowHeightForAngular__CachedResult = null;
            this.getChanceRowHeightForAngular__update();
        }
        return this.getChanceRowHeightForAngular__CachedResult;
    }

    public getChanceRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getChanceRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getChanceRowHeightForAngular__update' + this.computeHash([]), () => this.getChanceRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChanceRowHeightForAngular__update' + this.computeHash([]), () => this.getChanceRowHeightForAngular__update())
        )).then(__v => this.getChanceRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChanceRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChanceRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRedInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Red workpieces";
        return val_$;
    }

    private getRedInputLabelTextForAngular__CachedResult: string = undefined;
    public getRedInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRedInputLabelTextForAngular__CachedResult === undefined) {
            this.getRedInputLabelTextForAngular__CachedResult = null;
            this.getRedInputLabelTextForAngular__update();
        }
        return this.getRedInputLabelTextForAngular__CachedResult;
    }

    public getRedInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getRedInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getRedInputLabelTextForAngular__update' + this.computeHash([]), () => this.getRedInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRedInputLabelTextForAngular__update' + this.computeHash([]), () => this.getRedInputLabelTextForAngular__update())
        )).then(__v => this.getRedInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRedInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRedInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRedInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getRedInputWidthForAngular__CachedResult: string = undefined;
    public getRedInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRedInputWidthForAngular__CachedResult === undefined) {
            this.getRedInputWidthForAngular__CachedResult = null;
            this.getRedInputWidthForAngular__update();
        }
        return this.getRedInputWidthForAngular__CachedResult;
    }

    public getRedInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getRedInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getRedInputWidthForAngular__update' + this.computeHash([]), () => this.getRedInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRedInputWidthForAngular__update' + this.computeHash([]), () => this.getRedInputWidthForAngular__update())
        )).then(__v => this.getRedInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRedInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRedInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRedInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRedEntry(__regObsToDomainObj, __regObsToStateVar), "_redEntry");
        return val_$;
    }

    private getRedInputEntryForAngular__CachedResult: string = undefined;
    public getRedInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRedInputEntryForAngular__CachedResult === undefined) {
            this.getRedInputEntryForAngular__CachedResult = null;
            this.getRedInputEntryForAngular__update();
        }
        return this.getRedInputEntryForAngular__CachedResult;
    }

    public getRedInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getRedInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getRedInputEntryForAngular__update' + this.computeHash([]), () => this.getRedInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRedInputEntryForAngular__update' + this.computeHash([]), () => this.getRedInputEntryForAngular__update())
        )).then(__v => this.getRedInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRedInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRedInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertRedInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setRedInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertRedInputEntry(conv_val_$);
        this.setRedEntry(val_$);
    }

    public getBlueInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Blue workpieces";
        return val_$;
    }

    private getBlueInputLabelTextForAngular__CachedResult: string = undefined;
    public getBlueInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBlueInputLabelTextForAngular__CachedResult === undefined) {
            this.getBlueInputLabelTextForAngular__CachedResult = null;
            this.getBlueInputLabelTextForAngular__update();
        }
        return this.getBlueInputLabelTextForAngular__CachedResult;
    }

    public getBlueInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getBlueInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getBlueInputLabelTextForAngular__update' + this.computeHash([]), () => this.getBlueInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBlueInputLabelTextForAngular__update' + this.computeHash([]), () => this.getBlueInputLabelTextForAngular__update())
        )).then(__v => this.getBlueInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBlueInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBlueInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBlueInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getBlueInputWidthForAngular__CachedResult: string = undefined;
    public getBlueInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBlueInputWidthForAngular__CachedResult === undefined) {
            this.getBlueInputWidthForAngular__CachedResult = null;
            this.getBlueInputWidthForAngular__update();
        }
        return this.getBlueInputWidthForAngular__CachedResult;
    }

    public getBlueInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getBlueInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getBlueInputWidthForAngular__update' + this.computeHash([]), () => this.getBlueInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBlueInputWidthForAngular__update' + this.computeHash([]), () => this.getBlueInputWidthForAngular__update())
        )).then(__v => this.getBlueInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBlueInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBlueInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBlueInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getBlueEntry(__regObsToDomainObj, __regObsToStateVar), "_blueEntry");
        return val_$;
    }

    private getBlueInputEntryForAngular__CachedResult: string = undefined;
    public getBlueInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBlueInputEntryForAngular__CachedResult === undefined) {
            this.getBlueInputEntryForAngular__CachedResult = null;
            this.getBlueInputEntryForAngular__update();
        }
        return this.getBlueInputEntryForAngular__CachedResult;
    }

    public getBlueInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getBlueInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getBlueInputEntryForAngular__update' + this.computeHash([]), () => this.getBlueInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBlueInputEntryForAngular__update' + this.computeHash([]), () => this.getBlueInputEntryForAngular__update())
        )).then(__v => this.getBlueInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBlueInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBlueInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertBlueInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setBlueInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertBlueInputEntry(conv_val_$);
        this.setBlueEntry(val_$);
    }

    public getOrderOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return null;
    }

    public getOrderInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Order";
        return val_$;
    }

    private getOrderInputLabelTextForAngular__CachedResult: string = undefined;
    public getOrderInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOrderInputLabelTextForAngular__CachedResult === undefined) {
            this.getOrderInputLabelTextForAngular__CachedResult = null;
            this.getOrderInputLabelTextForAngular__update();
        }
        return this.getOrderInputLabelTextForAngular__CachedResult;
    }

    public getOrderInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getOrderInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getOrderInputLabelTextForAngular__update' + this.computeHash([]), () => this.getOrderInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOrderInputLabelTextForAngular__update' + this.computeHash([]), () => this.getOrderInputLabelTextForAngular__update())
        )).then(__v => this.getOrderInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOrderInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOrderInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOrderInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getOrderInputWidthForAngular__CachedResult: string = undefined;
    public getOrderInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOrderInputWidthForAngular__CachedResult === undefined) {
            this.getOrderInputWidthForAngular__CachedResult = null;
            this.getOrderInputWidthForAngular__update();
        }
        return this.getOrderInputWidthForAngular__CachedResult;
    }

    public getOrderInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getOrderInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getOrderInputWidthForAngular__update' + this.computeHash([]), () => this.getOrderInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOrderInputWidthForAngular__update' + this.computeHash([]), () => this.getOrderInputWidthForAngular__update())
        )).then(__v => this.getOrderInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOrderInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOrderInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getOrderInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getOrderOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getOrderInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getOrderInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOrderInputOptionsForAngular__CachedResult === undefined) {
            this.getOrderInputOptionsForAngular__CachedResult = null;
            this.getOrderInputOptionsForAngular__update();
        }
        return this.getOrderInputOptionsForAngular__CachedResult;
    }

    public getOrderInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getOrderInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getOrderInputOptionsForAngular__update' + this.computeHash([]), () => this.getOrderInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOrderInputOptionsForAngular__update' + this.computeHash([]), () => this.getOrderInputOptionsForAngular__update())
        )).then(__v => this.getOrderInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getOrderInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getOrderInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getOrderInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getOrderEntry(__regObsToDomainObj, __regObsToStateVar), "_orderEntry");
        return val_$;
    }

    private getOrderInputEntryForAngular__CachedResult: string = undefined;
    public getOrderInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOrderInputEntryForAngular__CachedResult === undefined) {
            this.getOrderInputEntryForAngular__CachedResult = null;
            this.getOrderInputEntryForAngular__update();
        }
        return this.getOrderInputEntryForAngular__CachedResult;
    }

    public getOrderInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getOrderInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getOrderInputEntryForAngular__update' + this.computeHash([]), () => this.getOrderInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOrderInputEntryForAngular__update' + this.computeHash([]), () => this.getOrderInputEntryForAngular__update())
        )).then(__v => this.getOrderInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOrderInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOrderInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertOrderInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setOrderInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertOrderInputEntry(conv_val_$);
        this.setOrderEntry(val_$);
    }

    public getSeedInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Seed (0 draws a new one)";
        return val_$;
    }

    private getSeedInputLabelTextForAngular__CachedResult: string = undefined;
    public getSeedInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSeedInputLabelTextForAngular__CachedResult === undefined) {
            this.getSeedInputLabelTextForAngular__CachedResult = null;
            this.getSeedInputLabelTextForAngular__update();
        }
        return this.getSeedInputLabelTextForAngular__CachedResult;
    }

    public getSeedInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getSeedInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getSeedInputLabelTextForAngular__update' + this.computeHash([]), () => this.getSeedInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSeedInputLabelTextForAngular__update' + this.computeHash([]), () => this.getSeedInputLabelTextForAngular__update())
        )).then(__v => this.getSeedInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSeedInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSeedInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSeedInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getSeedInputWidthForAngular__CachedResult: string = undefined;
    public getSeedInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSeedInputWidthForAngular__CachedResult === undefined) {
            this.getSeedInputWidthForAngular__CachedResult = null;
            this.getSeedInputWidthForAngular__update();
        }
        return this.getSeedInputWidthForAngular__CachedResult;
    }

    public getSeedInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getSeedInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getSeedInputWidthForAngular__update' + this.computeHash([]), () => this.getSeedInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSeedInputWidthForAngular__update' + this.computeHash([]), () => this.getSeedInputWidthForAngular__update())
        )).then(__v => this.getSeedInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSeedInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSeedInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSeedInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSeedEntry(__regObsToDomainObj, __regObsToStateVar), "_seedEntry");
        return val_$;
    }

    private getSeedInputEntryForAngular__CachedResult: string = undefined;
    public getSeedInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSeedInputEntryForAngular__CachedResult === undefined) {
            this.getSeedInputEntryForAngular__CachedResult = null;
            this.getSeedInputEntryForAngular__update();
        }
        return this.getSeedInputEntryForAngular__CachedResult;
    }

    public getSeedInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getSeedInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getSeedInputEntryForAngular__update' + this.computeHash([]), () => this.getSeedInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSeedInputEntryForAngular__update' + this.computeHash([]), () => this.getSeedInputEntryForAngular__update())
        )).then(__v => this.getSeedInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSeedInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSeedInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSeedInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSeedInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSeedInputEntry(conv_val_$);
        this.setSeedEntry(val_$);
    }

    public getPackageRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getPackageRowColGapForAngular__CachedResult: string = undefined;
    public getPackageRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageRowColGapForAngular__CachedResult === undefined) {
            this.getPackageRowColGapForAngular__CachedResult = null;
            this.getPackageRowColGapForAngular__update();
        }
        return this.getPackageRowColGapForAngular__CachedResult;
    }

    public getPackageRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getPackageRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getPackageRowColGapForAngular__update' + this.computeHash([]), () => this.getPackageRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageRowColGapForAngular__update' + this.computeHash([]), () => this.getPackageRowColGapForAngular__update())
        )).then(__v => this.getPackageRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPackageRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPackageRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getPackageRowRowGapForAngular__CachedResult: string = undefined;
    public getPackageRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageRowRowGapForAngular__CachedResult === undefined) {
            this.getPackageRowRowGapForAngular__CachedResult = null;
            this.getPackageRowRowGapForAngular__update();
        }
        return this.getPackageRowRowGapForAngular__CachedResult;
    }

    public getPackageRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getPackageRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getPackageRowRowGapForAngular__update' + this.computeHash([]), () => this.getPackageRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageRowRowGapForAngular__update' + this.computeHash([]), () => this.getPackageRowRowGapForAngular__update())
        )).then(__v => this.getPackageRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPackageRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPackageRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getPackageRowWrapForAngular__CachedResult: string = undefined;
    public getPackageRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageRowWrapForAngular__CachedResult === undefined) {
            this.getPackageRowWrapForAngular__CachedResult = null;
            this.getPackageRowWrapForAngular__update();
        }
        return this.getPackageRowWrapForAngular__CachedResult;
    }

    public getPackageRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getPackageRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getPackageRowWrapForAngular__update' + this.computeHash([]), () => this.getPackageRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageRowWrapForAngular__update' + this.computeHash([]), () => this.getPackageRowWrapForAngular__update())
        )).then(__v => this.getPackageRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPackageRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPackageRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPackageRowHeightForAngular__CachedResult: string = undefined;
    public getPackageRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageRowHeightForAngular__CachedResult === undefined) {
            this.getPackageRowHeightForAngular__CachedResult = null;
            this.getPackageRowHeightForAngular__update();
        }
        return this.getPackageRowHeightForAngular__CachedResult;
    }

    public getPackageRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getPackageRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getPackageRowHeightForAngular__update' + this.computeHash([]), () => this.getPackageRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageRowHeightForAngular__update' + this.computeHash([]), () => this.getPackageRowHeightForAngular__update())
        )).then(__v => this.getPackageRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPackageRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimatePlantText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getEstimatePlantValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getEstimatePlantText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEstimatePlantValueForAngular__CachedResult: string = undefined;
    public getEstimatePlantValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimatePlantValueForAngular__CachedResult === undefined) {
            this.getEstimatePlantValueForAngular__CachedResult = null;
            this.getEstimatePlantValueForAngular__update();
        }
        return this.getEstimatePlantValueForAngular__CachedResult;
    }

    public getEstimatePlantValueForAngular__update(): void {
        
        Promise.resolve(this.getEstimatePlantValueForAngular(
            this.createDomainObserverRegisterFunction('getEstimatePlantValueForAngular__update' + this.computeHash([]), () => this.getEstimatePlantValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimatePlantValueForAngular__update' + this.computeHash([]), () => this.getEstimatePlantValueForAngular__update())
        )).then(__v => this.getEstimatePlantValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimatePlantValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimatePlantValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimatePlantHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getEstimatePlantHeightForAngular__CachedResult: string = undefined;
    public getEstimatePlantHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimatePlantHeightForAngular__CachedResult === undefined) {
            this.getEstimatePlantHeightForAngular__CachedResult = null;
            this.getEstimatePlantHeightForAngular__update();
        }
        return this.getEstimatePlantHeightForAngular__CachedResult;
    }

    public getEstimatePlantHeightForAngular__update(): void {
        
        Promise.resolve(this.getEstimatePlantHeightForAngular(
            this.createDomainObserverRegisterFunction('getEstimatePlantHeightForAngular__update' + this.computeHash([]), () => this.getEstimatePlantHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimatePlantHeightForAngular__update' + this.computeHash([]), () => this.getEstimatePlantHeightForAngular__update())
        )).then(__v => this.getEstimatePlantHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimatePlantHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimatePlantHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimateRealText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getEstimateRealValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getEstimateRealText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEstimateRealValueForAngular__CachedResult: string = undefined;
    public getEstimateRealValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateRealValueForAngular__CachedResult === undefined) {
            this.getEstimateRealValueForAngular__CachedResult = null;
            this.getEstimateRealValueForAngular__update();
        }
        return this.getEstimateRealValueForAngular__CachedResult;
    }

    public getEstimateRealValueForAngular__update(): void {
        
        Promise.resolve(this.getEstimateRealValueForAngular(
            this.createDomainObserverRegisterFunction('getEstimateRealValueForAngular__update' + this.computeHash([]), () => this.getEstimateRealValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateRealValueForAngular__update' + this.computeHash([]), () => this.getEstimateRealValueForAngular__update())
        )).then(__v => this.getEstimateRealValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateRealValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateRealValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimateRealHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getEstimateRealHeightForAngular__CachedResult: string = undefined;
    public getEstimateRealHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateRealHeightForAngular__CachedResult === undefined) {
            this.getEstimateRealHeightForAngular__CachedResult = null;
            this.getEstimateRealHeightForAngular__update();
        }
        return this.getEstimateRealHeightForAngular__CachedResult;
    }

    public getEstimateRealHeightForAngular__update(): void {
        
        Promise.resolve(this.getEstimateRealHeightForAngular(
            this.createDomainObserverRegisterFunction('getEstimateRealHeightForAngular__update' + this.computeHash([]), () => this.getEstimateRealHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateRealHeightForAngular__update' + this.computeHash([]), () => this.getEstimateRealHeightForAngular__update())
        )).then(__v => this.getEstimateRealHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateRealHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateRealHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimateFlagText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getEstimateFlagValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getEstimateFlagText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEstimateFlagValueForAngular__CachedResult: string = undefined;
    public getEstimateFlagValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateFlagValueForAngular__CachedResult === undefined) {
            this.getEstimateFlagValueForAngular__CachedResult = null;
            this.getEstimateFlagValueForAngular__update();
        }
        return this.getEstimateFlagValueForAngular__CachedResult;
    }

    public getEstimateFlagValueForAngular__update(): void {
        
        Promise.resolve(this.getEstimateFlagValueForAngular(
            this.createDomainObserverRegisterFunction('getEstimateFlagValueForAngular__update' + this.computeHash([]), () => this.getEstimateFlagValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateFlagValueForAngular__update' + this.computeHash([]), () => this.getEstimateFlagValueForAngular__update())
        )).then(__v => this.getEstimateFlagValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateFlagValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateFlagValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimateFlagWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getEstimateFlagWeightForAngular__CachedResult: string = undefined;
    public getEstimateFlagWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateFlagWeightForAngular__CachedResult === undefined) {
            this.getEstimateFlagWeightForAngular__CachedResult = null;
            this.getEstimateFlagWeightForAngular__update();
        }
        return this.getEstimateFlagWeightForAngular__CachedResult;
    }

    public getEstimateFlagWeightForAngular__update(): void {
        
        Promise.resolve(this.getEstimateFlagWeightForAngular(
            this.createDomainObserverRegisterFunction('getEstimateFlagWeightForAngular__update' + this.computeHash([]), () => this.getEstimateFlagWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateFlagWeightForAngular__update' + this.computeHash([]), () => this.getEstimateFlagWeightForAngular__update())
        )).then(__v => this.getEstimateFlagWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateFlagWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateFlagWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimateFlagHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getEstimateFlagHeightForAngular__CachedResult: string = undefined;
    public getEstimateFlagHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateFlagHeightForAngular__CachedResult === undefined) {
            this.getEstimateFlagHeightForAngular__CachedResult = null;
            this.getEstimateFlagHeightForAngular__update();
        }
        return this.getEstimateFlagHeightForAngular__CachedResult;
    }

    public getEstimateFlagHeightForAngular__update(): void {
        
        Promise.resolve(this.getEstimateFlagHeightForAngular(
            this.createDomainObserverRegisterFunction('getEstimateFlagHeightForAngular__update' + this.computeHash([]), () => this.getEstimateFlagHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateFlagHeightForAngular__update' + this.computeHash([]), () => this.getEstimateFlagHeightForAngular__update())
        )).then(__v => this.getEstimateFlagHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateFlagHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateFlagHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimateNoteText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getEstimateNoteValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getEstimateNoteText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEstimateNoteValueForAngular__CachedResult: string = undefined;
    public getEstimateNoteValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateNoteValueForAngular__CachedResult === undefined) {
            this.getEstimateNoteValueForAngular__CachedResult = null;
            this.getEstimateNoteValueForAngular__update();
        }
        return this.getEstimateNoteValueForAngular__CachedResult;
    }

    public getEstimateNoteValueForAngular__update(): void {
        
        Promise.resolve(this.getEstimateNoteValueForAngular(
            this.createDomainObserverRegisterFunction('getEstimateNoteValueForAngular__update' + this.computeHash([]), () => this.getEstimateNoteValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateNoteValueForAngular__update' + this.computeHash([]), () => this.getEstimateNoteValueForAngular__update())
        )).then(__v => this.getEstimateNoteValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateNoteValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateNoteValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimateNoteHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getEstimateNoteHeightForAngular__CachedResult: string = undefined;
    public getEstimateNoteHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateNoteHeightForAngular__CachedResult === undefined) {
            this.getEstimateNoteHeightForAngular__CachedResult = null;
            this.getEstimateNoteHeightForAngular__update();
        }
        return this.getEstimateNoteHeightForAngular__CachedResult;
    }

    public getEstimateNoteHeightForAngular__update(): void {
        
        Promise.resolve(this.getEstimateNoteHeightForAngular(
            this.createDomainObserverRegisterFunction('getEstimateNoteHeightForAngular__update' + this.computeHash([]), () => this.getEstimateNoteHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateNoteHeightForAngular__update' + this.computeHash([]), () => this.getEstimateNoteHeightForAngular__update())
        )).then(__v => this.getEstimateNoteHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateNoteHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateNoteHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimateColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getEstimateColumnRowGapForAngular__CachedResult: string = undefined;
    public getEstimateColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateColumnRowGapForAngular__CachedResult === undefined) {
            this.getEstimateColumnRowGapForAngular__CachedResult = null;
            this.getEstimateColumnRowGapForAngular__update();
        }
        return this.getEstimateColumnRowGapForAngular__CachedResult;
    }

    public getEstimateColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEstimateColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEstimateColumnRowGapForAngular__update' + this.computeHash([]), () => this.getEstimateColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateColumnRowGapForAngular__update' + this.computeHash([]), () => this.getEstimateColumnRowGapForAngular__update())
        )).then(__v => this.getEstimateColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimateColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEstimateColumnHeightForAngular__CachedResult: string = undefined;
    public getEstimateColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateColumnHeightForAngular__CachedResult === undefined) {
            this.getEstimateColumnHeightForAngular__CachedResult = null;
            this.getEstimateColumnHeightForAngular__update();
        }
        return this.getEstimateColumnHeightForAngular__CachedResult;
    }

    public getEstimateColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getEstimateColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getEstimateColumnHeightForAngular__update' + this.computeHash([]), () => this.getEstimateColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateColumnHeightForAngular__update' + this.computeHash([]), () => this.getEstimateColumnHeightForAngular__update())
        )).then(__v => this.getEstimateColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVerboseInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Verbose log";
        return val_$;
    }

    private getVerboseInputLabelTextForAngular__CachedResult: string = undefined;
    public getVerboseInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerboseInputLabelTextForAngular__CachedResult === undefined) {
            this.getVerboseInputLabelTextForAngular__CachedResult = null;
            this.getVerboseInputLabelTextForAngular__update();
        }
        return this.getVerboseInputLabelTextForAngular__CachedResult;
    }

    public getVerboseInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getVerboseInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getVerboseInputLabelTextForAngular__update' + this.computeHash([]), () => this.getVerboseInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerboseInputLabelTextForAngular__update' + this.computeHash([]), () => this.getVerboseInputLabelTextForAngular__update())
        )).then(__v => this.getVerboseInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVerboseInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVerboseInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVerboseInputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isVerboseLog(__regObsToDomainObj, __regObsToStateVar), "_verboseLog");
        return val_$;
    }

    private getVerboseInputCheckedForAngular__CachedResult: boolean = undefined;
    public getVerboseInputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerboseInputCheckedForAngular__CachedResult === undefined) {
            this.getVerboseInputCheckedForAngular__CachedResult = null;
            this.getVerboseInputCheckedForAngular__update();
        }
        return this.getVerboseInputCheckedForAngular__CachedResult;
    }

    public getVerboseInputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getVerboseInputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getVerboseInputCheckedForAngular__update' + this.computeHash([]), () => this.getVerboseInputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerboseInputCheckedForAngular__update' + this.computeHash([]), () => this.getVerboseInputCheckedForAngular__update())
        )).then(__v => this.getVerboseInputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVerboseInputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getVerboseInputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertVerboseInputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setVerboseInputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertVerboseInputChecked(conv_val_$);
        this.setVerboseLog(val_$);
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
        const val_$: string = "Start";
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

    public async startButtonLeftClick(event_$: void) {
        if (await this.startRun() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.startRun()));
        }
    }

    public async importFile(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<any> {
        return null;
    }

    public getImportButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Import configuration";
        return val_$;
    }

    private getImportButtonLabelForAngular__CachedResult: string = undefined;
    public getImportButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getImportButtonLabelForAngular__CachedResult === undefined) {
            this.getImportButtonLabelForAngular__CachedResult = null;
            this.getImportButtonLabelForAngular__update();
        }
        return this.getImportButtonLabelForAngular__CachedResult;
    }

    public getImportButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getImportButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getImportButtonLabelForAngular__update' + this.computeHash([]), () => this.getImportButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getImportButtonLabelForAngular__update' + this.computeHash([]), () => this.getImportButtonLabelForAngular__update())
        )).then(__v => this.getImportButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getImportButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getImportButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getImportButtonFileRead(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<any> {
        if (false){
            return null;
        }
        const val_$: any = await this.importFile(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getImportButtonFileReadForAngular__CachedResult: any = undefined;
    public getImportButtonFileReadForAngular__ChangeDetection(): any {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getImportButtonFileReadForAngular__CachedResult === undefined) {
            this.getImportButtonFileReadForAngular__CachedResult = null;
            this.getImportButtonFileReadForAngular__update();
        }
        return this.getImportButtonFileReadForAngular__CachedResult;
    }

    public getImportButtonFileReadForAngular__update(): void {
        
        Promise.resolve(this.getImportButtonFileReadForAngular(
            this.createDomainObserverRegisterFunction('getImportButtonFileReadForAngular__update' + this.computeHash([]), () => this.getImportButtonFileReadForAngular__update()),
            this.createStateVarObserverRegisterFunction('getImportButtonFileReadForAngular__update' + this.computeHash([]), () => this.getImportButtonFileReadForAngular__update())
        )).then(__v => this.getImportButtonFileReadForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getImportButtonFileReadForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<any> {
        return await this.getImportButtonFileRead(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getProblemLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getProblemTextValue(problemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = problemLine;
        return val_$;
    }

    private getProblemTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getProblemTextValueForAngular__ChangeDetection(problemLine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemTextValueForAngular__CachedResult.get([problemLine]) === undefined) {
            this.getProblemTextValueForAngular__CachedResult.set([problemLine], null);
            this.getProblemTextValueForAngular__update(problemLine);
        }
        return this.getProblemTextValueForAngular__CachedResult.get([problemLine]);
    }

    public getProblemTextValueForAngular__update(problemLine: string): void {
        
        Promise.resolve(this.getProblemTextValueForAngular(problemLine,
            this.createDomainObserverRegisterFunction('getProblemTextValueForAngular__update' + this.computeHash([problemLine]), () => this.getProblemTextValueForAngular__update(problemLine)),
            this.createStateVarObserverRegisterFunction('getProblemTextValueForAngular__update' + this.computeHash([problemLine]), () => this.getProblemTextValueForAngular__update(problemLine))
        )).then(__v => this.getProblemTextValueForAngular__CachedResult.set([problemLine], __v === undefined ? null : __v));
    }

    /*private*/ getProblemTextValueForAngular(problemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemTextValue(problemLine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getProblemTextHeight(problemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getProblemTextHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getProblemTextHeightForAngular__ChangeDetection(problemLine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemTextHeightForAngular__CachedResult.get([problemLine]) === undefined) {
            this.getProblemTextHeightForAngular__CachedResult.set([problemLine], null);
            this.getProblemTextHeightForAngular__update(problemLine);
        }
        return this.getProblemTextHeightForAngular__CachedResult.get([problemLine]);
    }

    public getProblemTextHeightForAngular__update(problemLine: string): void {
        
        Promise.resolve(this.getProblemTextHeightForAngular(problemLine,
            this.createDomainObserverRegisterFunction('getProblemTextHeightForAngular__update' + this.computeHash([problemLine]), () => this.getProblemTextHeightForAngular__update(problemLine)),
            this.createStateVarObserverRegisterFunction('getProblemTextHeightForAngular__update' + this.computeHash([problemLine]), () => this.getProblemTextHeightForAngular__update(problemLine))
        )).then(__v => this.getProblemTextHeightForAngular__CachedResult.set([problemLine], __v === undefined ? null : __v));
    }

    /*private*/ getProblemTextHeightForAngular(problemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemTextHeight(problemLine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getProblemTextWeight(problemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getProblemTextWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getProblemTextWeightForAngular__ChangeDetection(problemLine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemTextWeightForAngular__CachedResult.get([problemLine]) === undefined) {
            this.getProblemTextWeightForAngular__CachedResult.set([problemLine], null);
            this.getProblemTextWeightForAngular__update(problemLine);
        }
        return this.getProblemTextWeightForAngular__CachedResult.get([problemLine]);
    }

    public getProblemTextWeightForAngular__update(problemLine: string): void {
        
        Promise.resolve(this.getProblemTextWeightForAngular(problemLine,
            this.createDomainObserverRegisterFunction('getProblemTextWeightForAngular__update' + this.computeHash([problemLine]), () => this.getProblemTextWeightForAngular__update(problemLine)),
            this.createStateVarObserverRegisterFunction('getProblemTextWeightForAngular__update' + this.computeHash([problemLine]), () => this.getProblemTextWeightForAngular__update(problemLine))
        )).then(__v => this.getProblemTextWeightForAngular__CachedResult.set([problemLine], __v === undefined ? null : __v));
    }

    /*private*/ getProblemTextWeightForAngular(problemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemTextWeight(problemLine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getProblemLines(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt1IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt1IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt1IterableForAngular__CachedResult === undefined) {
            this.getIt1IterableForAngular__CachedResult = null;
            this.getIt1IterableForAngular__update();
        }
        return this.getIt1IterableForAngular__CachedResult;
    }

    public getIt1IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt1IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt1IterableForAngular__update' + this.computeHash([]), () => this.getIt1IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt1IterableForAngular__update' + this.computeHash([]), () => this.getIt1IterableForAngular__update())
        )).then(__v => this.getIt1IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt1IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getProblemListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getProblemListRowGapForAngular__CachedResult: string = undefined;
    public getProblemListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemListRowGapForAngular__CachedResult === undefined) {
            this.getProblemListRowGapForAngular__CachedResult = null;
            this.getProblemListRowGapForAngular__update();
        }
        return this.getProblemListRowGapForAngular__CachedResult;
    }

    public getProblemListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getProblemListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getProblemListRowGapForAngular__update' + this.computeHash([]), () => this.getProblemListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProblemListRowGapForAngular__update' + this.computeHash([]), () => this.getProblemListRowGapForAngular__update())
        )).then(__v => this.getProblemListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProblemListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProblemListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getProblemListHeightForAngular__CachedResult: string = undefined;
    public getProblemListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemListHeightForAngular__CachedResult === undefined) {
            this.getProblemListHeightForAngular__CachedResult = null;
            this.getProblemListHeightForAngular__update();
        }
        return this.getProblemListHeightForAngular__CachedResult;
    }

    public getProblemListHeightForAngular__update(): void {
        
        Promise.resolve(this.getProblemListHeightForAngular(
            this.createDomainObserverRegisterFunction('getProblemListHeightForAngular__update' + this.computeHash([]), () => this.getProblemListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProblemListHeightForAngular__update' + this.computeHash([]), () => this.getProblemListHeightForAngular__update())
        )).then(__v => this.getProblemListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProblemListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNewRunFormRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getNewRunFormRowGapForAngular__CachedResult: string = undefined;
    public getNewRunFormRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNewRunFormRowGapForAngular__CachedResult === undefined) {
            this.getNewRunFormRowGapForAngular__CachedResult = null;
            this.getNewRunFormRowGapForAngular__update();
        }
        return this.getNewRunFormRowGapForAngular__CachedResult;
    }

    public getNewRunFormRowGapForAngular__update(): void {
        
        Promise.resolve(this.getNewRunFormRowGapForAngular(
            this.createDomainObserverRegisterFunction('getNewRunFormRowGapForAngular__update' + this.computeHash([]), () => this.getNewRunFormRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNewRunFormRowGapForAngular__update' + this.computeHash([]), () => this.getNewRunFormRowGapForAngular__update())
        )).then(__v => this.getNewRunFormRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNewRunFormRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNewRunFormRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNewRunFormHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getNewRunFormHeightForAngular__CachedResult: string = undefined;
    public getNewRunFormHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNewRunFormHeightForAngular__CachedResult === undefined) {
            this.getNewRunFormHeightForAngular__CachedResult = null;
            this.getNewRunFormHeightForAngular__update();
        }
        return this.getNewRunFormHeightForAngular__CachedResult;
    }

    public getNewRunFormHeightForAngular__update(): void {
        
        Promise.resolve(this.getNewRunFormHeightForAngular(
            this.createDomainObserverRegisterFunction('getNewRunFormHeightForAngular__update' + this.computeHash([]), () => this.getNewRunFormHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNewRunFormHeightForAngular__update' + this.computeHash([]), () => this.getNewRunFormHeightForAngular__update())
        )).then(__v => this.getNewRunFormHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNewRunFormHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNewRunFormHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunsHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Runs";
        return val_$;
    }

    private getRunsHeadingValueForAngular__CachedResult: string = undefined;
    public getRunsHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunsHeadingValueForAngular__CachedResult === undefined) {
            this.getRunsHeadingValueForAngular__CachedResult = null;
            this.getRunsHeadingValueForAngular__update();
        }
        return this.getRunsHeadingValueForAngular__CachedResult;
    }

    public getRunsHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getRunsHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getRunsHeadingValueForAngular__update' + this.computeHash([]), () => this.getRunsHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunsHeadingValueForAngular__update' + this.computeHash([]), () => this.getRunsHeadingValueForAngular__update())
        )).then(__v => this.getRunsHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunsHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunsHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunsHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.4rem";
        return val_$;
    }

    private getRunsHeadingSizeForAngular__CachedResult: string = undefined;
    public getRunsHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunsHeadingSizeForAngular__CachedResult === undefined) {
            this.getRunsHeadingSizeForAngular__CachedResult = null;
            this.getRunsHeadingSizeForAngular__update();
        }
        return this.getRunsHeadingSizeForAngular__CachedResult;
    }

    public getRunsHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getRunsHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getRunsHeadingSizeForAngular__update' + this.computeHash([]), () => this.getRunsHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunsHeadingSizeForAngular__update' + this.computeHash([]), () => this.getRunsHeadingSizeForAngular__update())
        )).then(__v => this.getRunsHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunsHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunsHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunsHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getRunsHeadingWeightForAngular__CachedResult: string = undefined;
    public getRunsHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunsHeadingWeightForAngular__CachedResult === undefined) {
            this.getRunsHeadingWeightForAngular__CachedResult = null;
            this.getRunsHeadingWeightForAngular__update();
        }
        return this.getRunsHeadingWeightForAngular__CachedResult;
    }

    public getRunsHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getRunsHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getRunsHeadingWeightForAngular__update' + this.computeHash([]), () => this.getRunsHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunsHeadingWeightForAngular__update' + this.computeHash([]), () => this.getRunsHeadingWeightForAngular__update())
        )).then(__v => this.getRunsHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunsHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunsHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunsHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRunsHeadingHeightForAngular__CachedResult: string = undefined;
    public getRunsHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunsHeadingHeightForAngular__CachedResult === undefined) {
            this.getRunsHeadingHeightForAngular__CachedResult = null;
            this.getRunsHeadingHeightForAngular__update();
        }
        return this.getRunsHeadingHeightForAngular__CachedResult;
    }

    public getRunsHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunsHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunsHeadingHeightForAngular__update' + this.computeHash([]), () => this.getRunsHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunsHeadingHeightForAngular__update' + this.computeHash([]), () => this.getRunsHeadingHeightForAngular__update())
        )).then(__v => this.getRunsHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunsHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunsHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFilterOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return null;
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

    public getFilterInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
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

    public async getFilterInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getFilterOptions(__regObsToDomainObj, __regObsToStateVar)));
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
        const val_$: string = __regObsToStateVar(this.getFilterEntry(__regObsToDomainObj, __regObsToStateVar), "_filterEntry");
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
        this.setFilterEntry(val_$);
    }

    public getSortOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return null;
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

    public getSortInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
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

    public async getSortInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getSortOptions(__regObsToDomainObj, __regObsToStateVar)));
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
        const val_$: string = __regObsToStateVar(this.getSortEntry(__regObsToDomainObj, __regObsToStateVar), "_sortEntry");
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
        this.setSortEntry(val_$);
    }

    public getDirectionOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return null;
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

    public getDirectionInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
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

    public async getDirectionInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getDirectionOptions(__regObsToDomainObj, __regObsToStateVar)));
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
        const val_$: string = __regObsToStateVar(this.getDirectionEntry(__regObsToDomainObj, __regObsToStateVar), "_directionEntry");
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
        this.setDirectionEntry(val_$);
    }

    public getListControlsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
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

    public getListControlsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getListControlsRowGapForAngular__CachedResult: string = undefined;
    public getListControlsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListControlsRowGapForAngular__CachedResult === undefined) {
            this.getListControlsRowGapForAngular__CachedResult = null;
            this.getListControlsRowGapForAngular__update();
        }
        return this.getListControlsRowGapForAngular__CachedResult;
    }

    public getListControlsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getListControlsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getListControlsRowGapForAngular__update' + this.computeHash([]), () => this.getListControlsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListControlsRowGapForAngular__update' + this.computeHash([]), () => this.getListControlsRowGapForAngular__update())
        )).then(__v => this.getListControlsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListControlsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getListControlsRowGap(__regObsToDomainObj, __regObsToStateVar);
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

    public getIdHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getIdHeaderWeightForAngular__CachedResult: string = undefined;
    public getIdHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdHeaderWeightForAngular__CachedResult === undefined) {
            this.getIdHeaderWeightForAngular__CachedResult = null;
            this.getIdHeaderWeightForAngular__update();
        }
        return this.getIdHeaderWeightForAngular__CachedResult;
    }

    public getIdHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getIdHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getIdHeaderWeightForAngular__update' + this.computeHash([]), () => this.getIdHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdHeaderWeightForAngular__update' + this.computeHash([]), () => this.getIdHeaderWeightForAngular__update())
        )).then(__v => this.getIdHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIdHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "5rem";
        return val_$;
    }

    private getIdHeaderWidthForAngular__CachedResult: string = undefined;
    public getIdHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdHeaderWidthForAngular__CachedResult === undefined) {
            this.getIdHeaderWidthForAngular__CachedResult = null;
            this.getIdHeaderWidthForAngular__update();
        }
        return this.getIdHeaderWidthForAngular__CachedResult;
    }

    public getIdHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getIdHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getIdHeaderWidthForAngular__update' + this.computeHash([]), () => this.getIdHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdHeaderWidthForAngular__update' + this.computeHash([]), () => this.getIdHeaderWidthForAngular__update())
        )).then(__v => this.getIdHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIdHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getIdHeaderHeightForAngular__CachedResult: string = undefined;
    public getIdHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdHeaderHeightForAngular__CachedResult === undefined) {
            this.getIdHeaderHeightForAngular__CachedResult = null;
            this.getIdHeaderHeightForAngular__update();
        }
        return this.getIdHeaderHeightForAngular__CachedResult;
    }

    public getIdHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getIdHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getIdHeaderHeightForAngular__update' + this.computeHash([]), () => this.getIdHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdHeaderHeightForAngular__update' + this.computeHash([]), () => this.getIdHeaderHeightForAngular__update())
        )).then(__v => this.getIdHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getStatusHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getStatusHeaderWeightForAngular__CachedResult: string = undefined;
    public getStatusHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusHeaderWeightForAngular__CachedResult === undefined) {
            this.getStatusHeaderWeightForAngular__CachedResult = null;
            this.getStatusHeaderWeightForAngular__update();
        }
        return this.getStatusHeaderWeightForAngular__CachedResult;
    }

    public getStatusHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getStatusHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getStatusHeaderWeightForAngular__update' + this.computeHash([]), () => this.getStatusHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatusHeaderWeightForAngular__update' + this.computeHash([]), () => this.getStatusHeaderWeightForAngular__update())
        )).then(__v => this.getStatusHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatusHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatusHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStatusHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "7rem";
        return val_$;
    }

    private getStatusHeaderWidthForAngular__CachedResult: string = undefined;
    public getStatusHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusHeaderWidthForAngular__CachedResult === undefined) {
            this.getStatusHeaderWidthForAngular__CachedResult = null;
            this.getStatusHeaderWidthForAngular__update();
        }
        return this.getStatusHeaderWidthForAngular__CachedResult;
    }

    public getStatusHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getStatusHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getStatusHeaderWidthForAngular__update' + this.computeHash([]), () => this.getStatusHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatusHeaderWidthForAngular__update' + this.computeHash([]), () => this.getStatusHeaderWidthForAngular__update())
        )).then(__v => this.getStatusHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatusHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatusHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStatusHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStatusHeaderHeightForAngular__CachedResult: string = undefined;
    public getStatusHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusHeaderHeightForAngular__CachedResult === undefined) {
            this.getStatusHeaderHeightForAngular__CachedResult = null;
            this.getStatusHeaderHeightForAngular__update();
        }
        return this.getStatusHeaderHeightForAngular__CachedResult;
    }

    public getStatusHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getStatusHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getStatusHeaderHeightForAngular__update' + this.computeHash([]), () => this.getStatusHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatusHeaderHeightForAngular__update' + this.computeHash([]), () => this.getStatusHeaderHeightForAngular__update())
        )).then(__v => this.getStatusHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatusHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatusHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getNameHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getNameHeaderWeightForAngular__CachedResult: string = undefined;
    public getNameHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameHeaderWeightForAngular__CachedResult === undefined) {
            this.getNameHeaderWeightForAngular__CachedResult = null;
            this.getNameHeaderWeightForAngular__update();
        }
        return this.getNameHeaderWeightForAngular__CachedResult;
    }

    public getNameHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getNameHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getNameHeaderWeightForAngular__update' + this.computeHash([]), () => this.getNameHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameHeaderWeightForAngular__update' + this.computeHash([]), () => this.getNameHeaderWeightForAngular__update())
        )).then(__v => this.getNameHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNameHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16rem";
        return val_$;
    }

    private getNameHeaderWidthForAngular__CachedResult: string = undefined;
    public getNameHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameHeaderWidthForAngular__CachedResult === undefined) {
            this.getNameHeaderWidthForAngular__CachedResult = null;
            this.getNameHeaderWidthForAngular__update();
        }
        return this.getNameHeaderWidthForAngular__CachedResult;
    }

    public getNameHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getNameHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getNameHeaderWidthForAngular__update' + this.computeHash([]), () => this.getNameHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameHeaderWidthForAngular__update' + this.computeHash([]), () => this.getNameHeaderWidthForAngular__update())
        )).then(__v => this.getNameHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNameHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getNameHeaderHeightForAngular__CachedResult: string = undefined;
    public getNameHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameHeaderHeightForAngular__CachedResult === undefined) {
            this.getNameHeaderHeightForAngular__CachedResult = null;
            this.getNameHeaderHeightForAngular__update();
        }
        return this.getNameHeaderHeightForAngular__CachedResult;
    }

    public getNameHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getNameHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getNameHeaderHeightForAngular__update' + this.computeHash([]), () => this.getNameHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameHeaderHeightForAngular__update' + this.computeHash([]), () => this.getNameHeaderHeightForAngular__update())
        )).then(__v => this.getNameHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getDurationHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getDurationHeaderWeightForAngular__CachedResult: string = undefined;
    public getDurationHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationHeaderWeightForAngular__CachedResult === undefined) {
            this.getDurationHeaderWeightForAngular__CachedResult = null;
            this.getDurationHeaderWeightForAngular__update();
        }
        return this.getDurationHeaderWeightForAngular__CachedResult;
    }

    public getDurationHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getDurationHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getDurationHeaderWeightForAngular__update' + this.computeHash([]), () => this.getDurationHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationHeaderWeightForAngular__update' + this.computeHash([]), () => this.getDurationHeaderWeightForAngular__update())
        )).then(__v => this.getDurationHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8rem";
        return val_$;
    }

    private getDurationHeaderWidthForAngular__CachedResult: string = undefined;
    public getDurationHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationHeaderWidthForAngular__CachedResult === undefined) {
            this.getDurationHeaderWidthForAngular__CachedResult = null;
            this.getDurationHeaderWidthForAngular__update();
        }
        return this.getDurationHeaderWidthForAngular__CachedResult;
    }

    public getDurationHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getDurationHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getDurationHeaderWidthForAngular__update' + this.computeHash([]), () => this.getDurationHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationHeaderWidthForAngular__update' + this.computeHash([]), () => this.getDurationHeaderWidthForAngular__update())
        )).then(__v => this.getDurationHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDurationHeaderHeightForAngular__CachedResult: string = undefined;
    public getDurationHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationHeaderHeightForAngular__CachedResult === undefined) {
            this.getDurationHeaderHeightForAngular__CachedResult = null;
            this.getDurationHeaderHeightForAngular__update();
        }
        return this.getDurationHeaderHeightForAngular__CachedResult;
    }

    public getDurationHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getDurationHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getDurationHeaderHeightForAngular__update' + this.computeHash([]), () => this.getDurationHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationHeaderHeightForAngular__update' + this.computeHash([]), () => this.getDurationHeaderHeightForAngular__update())
        )).then(__v => this.getDurationHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getMachinesHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getMachinesHeaderWeightForAngular__CachedResult: string = undefined;
    public getMachinesHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesHeaderWeightForAngular__CachedResult === undefined) {
            this.getMachinesHeaderWeightForAngular__CachedResult = null;
            this.getMachinesHeaderWeightForAngular__update();
        }
        return this.getMachinesHeaderWeightForAngular__CachedResult;
    }

    public getMachinesHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getMachinesHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getMachinesHeaderWeightForAngular__update' + this.computeHash([]), () => this.getMachinesHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesHeaderWeightForAngular__update' + this.computeHash([]), () => this.getMachinesHeaderWeightForAngular__update())
        )).then(__v => this.getMachinesHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinesHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "7rem";
        return val_$;
    }

    private getMachinesHeaderWidthForAngular__CachedResult: string = undefined;
    public getMachinesHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesHeaderWidthForAngular__CachedResult === undefined) {
            this.getMachinesHeaderWidthForAngular__CachedResult = null;
            this.getMachinesHeaderWidthForAngular__update();
        }
        return this.getMachinesHeaderWidthForAngular__CachedResult;
    }

    public getMachinesHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getMachinesHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getMachinesHeaderWidthForAngular__update' + this.computeHash([]), () => this.getMachinesHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesHeaderWidthForAngular__update' + this.computeHash([]), () => this.getMachinesHeaderWidthForAngular__update())
        )).then(__v => this.getMachinesHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinesHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMachinesHeaderHeightForAngular__CachedResult: string = undefined;
    public getMachinesHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesHeaderHeightForAngular__CachedResult === undefined) {
            this.getMachinesHeaderHeightForAngular__CachedResult = null;
            this.getMachinesHeaderHeightForAngular__update();
        }
        return this.getMachinesHeaderHeightForAngular__CachedResult;
    }

    public getMachinesHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachinesHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachinesHeaderHeightForAngular__update' + this.computeHash([]), () => this.getMachinesHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesHeaderHeightForAngular__update' + this.computeHash([]), () => this.getMachinesHeaderHeightForAngular__update())
        )).then(__v => this.getMachinesHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getConsumptionHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getConsumptionHeaderWeightForAngular__CachedResult: string = undefined;
    public getConsumptionHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionHeaderWeightForAngular__CachedResult === undefined) {
            this.getConsumptionHeaderWeightForAngular__CachedResult = null;
            this.getConsumptionHeaderWeightForAngular__update();
        }
        return this.getConsumptionHeaderWeightForAngular__CachedResult;
    }

    public getConsumptionHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getConsumptionHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getConsumptionHeaderWeightForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConsumptionHeaderWeightForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderWeightForAngular__update())
        )).then(__v => this.getConsumptionHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConsumptionHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConsumptionHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getConsumptionHeaderWidthForAngular__CachedResult: string = undefined;
    public getConsumptionHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionHeaderWidthForAngular__CachedResult === undefined) {
            this.getConsumptionHeaderWidthForAngular__CachedResult = null;
            this.getConsumptionHeaderWidthForAngular__update();
        }
        return this.getConsumptionHeaderWidthForAngular__CachedResult;
    }

    public getConsumptionHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getConsumptionHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getConsumptionHeaderWidthForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConsumptionHeaderWidthForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderWidthForAngular__update())
        )).then(__v => this.getConsumptionHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConsumptionHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConsumptionHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getConsumptionHeaderHeightForAngular__CachedResult: string = undefined;
    public getConsumptionHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionHeaderHeightForAngular__CachedResult === undefined) {
            this.getConsumptionHeaderHeightForAngular__CachedResult = null;
            this.getConsumptionHeaderHeightForAngular__update();
        }
        return this.getConsumptionHeaderHeightForAngular__CachedResult;
    }

    public getConsumptionHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getConsumptionHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getConsumptionHeaderHeightForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConsumptionHeaderHeightForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderHeightForAngular__update())
        )).then(__v => this.getConsumptionHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConsumptionHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConsumptionHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getModeHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getModeHeaderWeightForAngular__CachedResult: string = undefined;
    public getModeHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeHeaderWeightForAngular__CachedResult === undefined) {
            this.getModeHeaderWeightForAngular__CachedResult = null;
            this.getModeHeaderWeightForAngular__update();
        }
        return this.getModeHeaderWeightForAngular__CachedResult;
    }

    public getModeHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getModeHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getModeHeaderWeightForAngular__update' + this.computeHash([]), () => this.getModeHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeHeaderWeightForAngular__update' + this.computeHash([]), () => this.getModeHeaderWeightForAngular__update())
        )).then(__v => this.getModeHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getModeHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "6rem";
        return val_$;
    }

    private getModeHeaderWidthForAngular__CachedResult: string = undefined;
    public getModeHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeHeaderWidthForAngular__CachedResult === undefined) {
            this.getModeHeaderWidthForAngular__CachedResult = null;
            this.getModeHeaderWidthForAngular__update();
        }
        return this.getModeHeaderWidthForAngular__CachedResult;
    }

    public getModeHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getModeHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getModeHeaderWidthForAngular__update' + this.computeHash([]), () => this.getModeHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeHeaderWidthForAngular__update' + this.computeHash([]), () => this.getModeHeaderWidthForAngular__update())
        )).then(__v => this.getModeHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getModeHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getModeHeaderHeightForAngular__CachedResult: string = undefined;
    public getModeHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeHeaderHeightForAngular__CachedResult === undefined) {
            this.getModeHeaderHeightForAngular__CachedResult = null;
            this.getModeHeaderHeightForAngular__update();
        }
        return this.getModeHeaderHeightForAngular__CachedResult;
    }

    public getModeHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getModeHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getModeHeaderHeightForAngular__update' + this.computeHash([]), () => this.getModeHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeHeaderHeightForAngular__update' + this.computeHash([]), () => this.getModeHeaderHeightForAngular__update())
        )).then(__v => this.getModeHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getHeaderRowColGapForAngular__CachedResult: string = undefined;
    public getHeaderRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderRowColGapForAngular__CachedResult === undefined) {
            this.getHeaderRowColGapForAngular__CachedResult = null;
            this.getHeaderRowColGapForAngular__update();
        }
        return this.getHeaderRowColGapForAngular__CachedResult;
    }

    public getHeaderRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getHeaderRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getHeaderRowColGapForAngular__update' + this.computeHash([]), () => this.getHeaderRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderRowColGapForAngular__update' + this.computeHash([]), () => this.getHeaderRowColGapForAngular__update())
        )).then(__v => this.getHeaderRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderRowColGap(__regObsToDomainObj, __regObsToStateVar);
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

    public async getShownRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return null;
    }

    public openRun(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getIdCellValue(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false || run == null){
            return null;
        }
        const val_$: string = run.getSimulationId();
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

    public getIdCellWidth(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "5rem";
        return val_$;
    }

    private getIdCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getIdCellWidthForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdCellWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getIdCellWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getIdCellWidthForAngular__update(run);
        }
        return this.getIdCellWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getIdCellWidthForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getIdCellWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getIdCellWidthForAngular__update' + this.computeHash([run]), () => this.getIdCellWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getIdCellWidthForAngular__update' + this.computeHash([run]), () => this.getIdCellWidthForAngular__update(run))
        )).then(__v => this.getIdCellWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getIdCellWidthForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getIdCellWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getIdCellHeight(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getIdCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getIdCellHeightForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdCellHeightForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getIdCellHeightForAngular__CachedResult.set([run.getGemId()], null);
            this.getIdCellHeightForAngular__update(run);
        }
        return this.getIdCellHeightForAngular__CachedResult.get([run.getGemId()]);
    }

    public getIdCellHeightForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getIdCellHeightForAngular(run,
            this.createDomainObserverRegisterFunction('getIdCellHeightForAngular__update' + this.computeHash([run]), () => this.getIdCellHeightForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getIdCellHeightForAngular__update' + this.computeHash([run]), () => this.getIdCellHeightForAngular__update(run))
        )).then(__v => this.getIdCellHeightForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getIdCellHeightForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getIdCellHeight(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public statusOf(val_$_$0: Simulation, 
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
        const val_$: string = this.statusOf(run, __regObsToDomainObj, __regObsToStateVar);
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

    public getStatusCellWidth(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "7rem";
        return val_$;
    }

    private getStatusCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStatusCellWidthForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusCellWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getStatusCellWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getStatusCellWidthForAngular__update(run);
        }
        return this.getStatusCellWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getStatusCellWidthForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getStatusCellWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getStatusCellWidthForAngular__update' + this.computeHash([run]), () => this.getStatusCellWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getStatusCellWidthForAngular__update' + this.computeHash([run]), () => this.getStatusCellWidthForAngular__update(run))
        )).then(__v => this.getStatusCellWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStatusCellWidthForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getStatusCellWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStatusCellHeight(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStatusCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStatusCellHeightForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusCellHeightForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getStatusCellHeightForAngular__CachedResult.set([run.getGemId()], null);
            this.getStatusCellHeightForAngular__update(run);
        }
        return this.getStatusCellHeightForAngular__CachedResult.get([run.getGemId()]);
    }

    public getStatusCellHeightForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getStatusCellHeightForAngular(run,
            this.createDomainObserverRegisterFunction('getStatusCellHeightForAngular__update' + this.computeHash([run]), () => this.getStatusCellHeightForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getStatusCellHeightForAngular__update' + this.computeHash([run]), () => this.getStatusCellHeightForAngular__update(run))
        )).then(__v => this.getStatusCellHeightForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStatusCellHeightForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getStatusCellHeight(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getNameCellValue(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false || run == null){
            return null;
        }
        const val_$: string = run.getName();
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

    public getNameCellWidth(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "16rem";
        return val_$;
    }

    private getNameCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getNameCellWidthForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameCellWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getNameCellWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getNameCellWidthForAngular__update(run);
        }
        return this.getNameCellWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getNameCellWidthForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getNameCellWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getNameCellWidthForAngular__update' + this.computeHash([run]), () => this.getNameCellWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getNameCellWidthForAngular__update' + this.computeHash([run]), () => this.getNameCellWidthForAngular__update(run))
        )).then(__v => this.getNameCellWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getNameCellWidthForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getNameCellWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getNameCellHeight(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getNameCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getNameCellHeightForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameCellHeightForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getNameCellHeightForAngular__CachedResult.set([run.getGemId()], null);
            this.getNameCellHeightForAngular__update(run);
        }
        return this.getNameCellHeightForAngular__CachedResult.get([run.getGemId()]);
    }

    public getNameCellHeightForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getNameCellHeightForAngular(run,
            this.createDomainObserverRegisterFunction('getNameCellHeightForAngular__update' + this.computeHash([run]), () => this.getNameCellHeightForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getNameCellHeightForAngular__update' + this.computeHash([run]), () => this.getNameCellHeightForAngular__update(run))
        )).then(__v => this.getNameCellHeightForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getNameCellHeightForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getNameCellHeight(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public durationOf(val_$_$0: Simulation, 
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
        const val_$: string = this.durationOf(run, __regObsToDomainObj, __regObsToStateVar);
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

    public getDurationCellWidth(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "8rem";
        return val_$;
    }

    private getDurationCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDurationCellWidthForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationCellWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getDurationCellWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getDurationCellWidthForAngular__update(run);
        }
        return this.getDurationCellWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getDurationCellWidthForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getDurationCellWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getDurationCellWidthForAngular__update' + this.computeHash([run]), () => this.getDurationCellWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getDurationCellWidthForAngular__update' + this.computeHash([run]), () => this.getDurationCellWidthForAngular__update(run))
        )).then(__v => this.getDurationCellWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getDurationCellWidthForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getDurationCellWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationCellHeight(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDurationCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDurationCellHeightForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationCellHeightForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getDurationCellHeightForAngular__CachedResult.set([run.getGemId()], null);
            this.getDurationCellHeightForAngular__update(run);
        }
        return this.getDurationCellHeightForAngular__CachedResult.get([run.getGemId()]);
    }

    public getDurationCellHeightForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getDurationCellHeightForAngular(run,
            this.createDomainObserverRegisterFunction('getDurationCellHeightForAngular__update' + this.computeHash([run]), () => this.getDurationCellHeightForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getDurationCellHeightForAngular__update' + this.computeHash([run]), () => this.getDurationCellHeightForAngular__update(run))
        )).then(__v => this.getDurationCellHeightForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getDurationCellHeightForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getDurationCellHeight(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public machinesOf(val_$_$0: Simulation, 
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
        const val_$: string = this.machinesOf(run, __regObsToDomainObj, __regObsToStateVar);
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

    public getMachinesCellWidth(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "7rem";
        return val_$;
    }

    private getMachinesCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachinesCellWidthForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesCellWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getMachinesCellWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getMachinesCellWidthForAngular__update(run);
        }
        return this.getMachinesCellWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getMachinesCellWidthForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getMachinesCellWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getMachinesCellWidthForAngular__update' + this.computeHash([run]), () => this.getMachinesCellWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getMachinesCellWidthForAngular__update' + this.computeHash([run]), () => this.getMachinesCellWidthForAngular__update(run))
        )).then(__v => this.getMachinesCellWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachinesCellWidthForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getMachinesCellWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinesCellHeight(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMachinesCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachinesCellHeightForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesCellHeightForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getMachinesCellHeightForAngular__CachedResult.set([run.getGemId()], null);
            this.getMachinesCellHeightForAngular__update(run);
        }
        return this.getMachinesCellHeightForAngular__CachedResult.get([run.getGemId()]);
    }

    public getMachinesCellHeightForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getMachinesCellHeightForAngular(run,
            this.createDomainObserverRegisterFunction('getMachinesCellHeightForAngular__update' + this.computeHash([run]), () => this.getMachinesCellHeightForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getMachinesCellHeightForAngular__update' + this.computeHash([run]), () => this.getMachinesCellHeightForAngular__update(run))
        )).then(__v => this.getMachinesCellHeightForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachinesCellHeightForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getMachinesCellHeight(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public consumptionOf(val_$_$0: Simulation, 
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
        const val_$: string = this.consumptionOf(run, __regObsToDomainObj, __regObsToStateVar);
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

    public getConsumptionCellWidth(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getConsumptionCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConsumptionCellWidthForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionCellWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getConsumptionCellWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getConsumptionCellWidthForAngular__update(run);
        }
        return this.getConsumptionCellWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getConsumptionCellWidthForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getConsumptionCellWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getConsumptionCellWidthForAngular__update' + this.computeHash([run]), () => this.getConsumptionCellWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getConsumptionCellWidthForAngular__update' + this.computeHash([run]), () => this.getConsumptionCellWidthForAngular__update(run))
        )).then(__v => this.getConsumptionCellWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getConsumptionCellWidthForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getConsumptionCellWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionCellHeight(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getConsumptionCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConsumptionCellHeightForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionCellHeightForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getConsumptionCellHeightForAngular__CachedResult.set([run.getGemId()], null);
            this.getConsumptionCellHeightForAngular__update(run);
        }
        return this.getConsumptionCellHeightForAngular__CachedResult.get([run.getGemId()]);
    }

    public getConsumptionCellHeightForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getConsumptionCellHeightForAngular(run,
            this.createDomainObserverRegisterFunction('getConsumptionCellHeightForAngular__update' + this.computeHash([run]), () => this.getConsumptionCellHeightForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getConsumptionCellHeightForAngular__update' + this.computeHash([run]), () => this.getConsumptionCellHeightForAngular__update(run))
        )).then(__v => this.getConsumptionCellHeightForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getConsumptionCellHeightForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getConsumptionCellHeight(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public modeOf(val_$_$0: Simulation, 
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
        const val_$: string = this.modeOf(run, __regObsToDomainObj, __regObsToStateVar);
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

    public getModeCellWidth(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "6rem";
        return val_$;
    }

    private getModeCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getModeCellWidthForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeCellWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getModeCellWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getModeCellWidthForAngular__update(run);
        }
        return this.getModeCellWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getModeCellWidthForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getModeCellWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getModeCellWidthForAngular__update' + this.computeHash([run]), () => this.getModeCellWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getModeCellWidthForAngular__update' + this.computeHash([run]), () => this.getModeCellWidthForAngular__update(run))
        )).then(__v => this.getModeCellWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getModeCellWidthForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getModeCellWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getModeCellHeight(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getModeCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getModeCellHeightForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeCellHeightForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getModeCellHeightForAngular__CachedResult.set([run.getGemId()], null);
            this.getModeCellHeightForAngular__update(run);
        }
        return this.getModeCellHeightForAngular__CachedResult.get([run.getGemId()]);
    }

    public getModeCellHeightForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getModeCellHeightForAngular(run,
            this.createDomainObserverRegisterFunction('getModeCellHeightForAngular__update' + this.computeHash([run]), () => this.getModeCellHeightForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getModeCellHeightForAngular__update' + this.computeHash([run]), () => this.getModeCellHeightForAngular__update(run))
        )).then(__v => this.getModeCellHeightForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getModeCellHeightForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getModeCellHeight(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRunRowColGap(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getRunRowColGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunRowColGapForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunRowColGapForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRunRowColGapForAngular__CachedResult.set([run.getGemId()], null);
            this.getRunRowColGapForAngular__update(run);
        }
        return this.getRunRowColGapForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRunRowColGapForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getRunRowColGapForAngular(run,
            this.createDomainObserverRegisterFunction('getRunRowColGapForAngular__update' + this.computeHash([run]), () => this.getRunRowColGapForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRunRowColGapForAngular__update' + this.computeHash([run]), () => this.getRunRowColGapForAngular__update(run))
        )).then(__v => this.getRunRowColGapForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunRowColGapForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRunRowColGap(run, __regObsToDomainObj, __regObsToStateVar);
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

    public getRunEntryWidth(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getRunEntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunEntryWidthForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEntryWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRunEntryWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getRunEntryWidthForAngular__update(run);
        }
        return this.getRunEntryWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRunEntryWidthForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getRunEntryWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getRunEntryWidthForAngular__update' + this.computeHash([run]), () => this.getRunEntryWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRunEntryWidthForAngular__update' + this.computeHash([run]), () => this.getRunEntryWidthForAngular__update(run))
        )).then(__v => this.getRunEntryWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunEntryWidthForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRunEntryWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEntryMargin(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getRunEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunEntryMarginForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEntryMarginForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRunEntryMarginForAngular__CachedResult.set([run.getGemId()], null);
            this.getRunEntryMarginForAngular__update(run);
        }
        return this.getRunEntryMarginForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRunEntryMarginForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getRunEntryMarginForAngular(run,
            this.createDomainObserverRegisterFunction('getRunEntryMarginForAngular__update' + this.computeHash([run]), () => this.getRunEntryMarginForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRunEntryMarginForAngular__update' + this.computeHash([run]), () => this.getRunEntryMarginForAngular__update(run))
        )).then(__v => this.getRunEntryMarginForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunEntryMarginForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRunEntryMargin(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public runEntryLeftClick(event_$: void, run: Simulation) {
        if (this.openRun(run) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openRun(run));
        }
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getShownRuns(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt2IterableForAngular__CachedResult: Array<Simulation> = undefined;
    public getIt2IterableForAngular__ChangeDetection(): Array<Simulation> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt2Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getRunTableRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getRunTableRowGapForAngular__CachedResult: string = undefined;
    public getRunTableRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunTableRowGapForAngular__CachedResult === undefined) {
            this.getRunTableRowGapForAngular__CachedResult = null;
            this.getRunTableRowGapForAngular__update();
        }
        return this.getRunTableRowGapForAngular__CachedResult;
    }

    public getRunTableRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRunTableRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRunTableRowGapForAngular__update' + this.computeHash([]), () => this.getRunTableRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunTableRowGapForAngular__update' + this.computeHash([]), () => this.getRunTableRowGapForAngular__update())
        )).then(__v => this.getRunTableRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunTableRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunTableRowGap(__regObsToDomainObj, __regObsToStateVar);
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

    public async getSelection(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return null;
    }

    public getShownRunDetailsRun(selectedRun: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(selectedRun);
        if (false){
            return null;
        }
        const val_$: Simulation = selectedRun;
        return val_$;
    }

    private getShownRunDetailsRunForAngular__CachedResult: ManyKeysMap<any, Simulation> = new ManyKeysMap()
    public getShownRunDetailsRunForAngular__ChangeDetection(selectedRun: Simulation): Simulation {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShownRunDetailsRunForAngular__CachedResult.get([selectedRun.getGemId()]) === undefined) {
            this.getShownRunDetailsRunForAngular__CachedResult.set([selectedRun.getGemId()], null);
            this.getShownRunDetailsRunForAngular__update(selectedRun);
        }
        return this.getShownRunDetailsRunForAngular__CachedResult.get([selectedRun.getGemId()]);
    }

    public getShownRunDetailsRunForAngular__update(selectedRun: Simulation): void {
        
        Promise.resolve(this.getShownRunDetailsRunForAngular(selectedRun,
            this.createDomainObserverRegisterFunction('getShownRunDetailsRunForAngular__update' + this.computeHash([selectedRun]), () => this.getShownRunDetailsRunForAngular__update(selectedRun)),
            this.createStateVarObserverRegisterFunction('getShownRunDetailsRunForAngular__update' + this.computeHash([selectedRun]), () => this.getShownRunDetailsRunForAngular__update(selectedRun))
        )).then(__v => this.getShownRunDetailsRunForAngular__CachedResult.set([selectedRun.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getShownRunDetailsRunForAngular(selectedRun: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(selectedRun);
        return __regObsToDomainObj(this.getShownRunDetailsRun(selectedRun, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSelection(__regObsToDomainObj, __regObsToStateVar)));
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

    public getSelectedRunDetailsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSelectedRunDetailsHeightForAngular__CachedResult: string = undefined;
    public getSelectedRunDetailsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSelectedRunDetailsHeightForAngular__CachedResult === undefined) {
            this.getSelectedRunDetailsHeightForAngular__CachedResult = null;
            this.getSelectedRunDetailsHeightForAngular__update();
        }
        return this.getSelectedRunDetailsHeightForAngular__CachedResult;
    }

    public getSelectedRunDetailsHeightForAngular__update(): void {
        
        Promise.resolve(this.getSelectedRunDetailsHeightForAngular(
            this.createDomainObserverRegisterFunction('getSelectedRunDetailsHeightForAngular__update' + this.computeHash([]), () => this.getSelectedRunDetailsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSelectedRunDetailsHeightForAngular__update' + this.computeHash([]), () => this.getSelectedRunDetailsHeightForAngular__update())
        )).then(__v => this.getSelectedRunDetailsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSelectedRunDetailsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSelectedRunDetailsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public closeDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCloseDetailsButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Close";
        return val_$;
    }

    private getCloseDetailsButtonLabelForAngular__CachedResult: string = undefined;
    public getCloseDetailsButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCloseDetailsButtonLabelForAngular__CachedResult === undefined) {
            this.getCloseDetailsButtonLabelForAngular__CachedResult = null;
            this.getCloseDetailsButtonLabelForAngular__update();
        }
        return this.getCloseDetailsButtonLabelForAngular__CachedResult;
    }

    public getCloseDetailsButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getCloseDetailsButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getCloseDetailsButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseDetailsButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCloseDetailsButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseDetailsButtonLabelForAngular__update())
        )).then(__v => this.getCloseDetailsButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCloseDetailsButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCloseDetailsButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public closeDetailsButtonLeftClick(event_$: void) {
        if (this.closeDetails() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.closeDetails());
        }
    }

    public getRunDetailsPanelRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getRunDetailsPanelRowGapForAngular__CachedResult: string = undefined;
    public getRunDetailsPanelRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunDetailsPanelRowGapForAngular__CachedResult === undefined) {
            this.getRunDetailsPanelRowGapForAngular__CachedResult = null;
            this.getRunDetailsPanelRowGapForAngular__update();
        }
        return this.getRunDetailsPanelRowGapForAngular__CachedResult;
    }

    public getRunDetailsPanelRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRunDetailsPanelRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRunDetailsPanelRowGapForAngular__update' + this.computeHash([]), () => this.getRunDetailsPanelRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunDetailsPanelRowGapForAngular__update' + this.computeHash([]), () => this.getRunDetailsPanelRowGapForAngular__update())
        )).then(__v => this.getRunDetailsPanelRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunDetailsPanelRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunDetailsPanelRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunDetailsPanelHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunDetailsPanelHeightForAngular__CachedResult: string = undefined;
    public getRunDetailsPanelHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunDetailsPanelHeightForAngular__CachedResult === undefined) {
            this.getRunDetailsPanelHeightForAngular__CachedResult = null;
            this.getRunDetailsPanelHeightForAngular__update();
        }
        return this.getRunDetailsPanelHeightForAngular__CachedResult;
    }

    public getRunDetailsPanelHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunDetailsPanelHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunDetailsPanelHeightForAngular__update' + this.computeHash([]), () => this.getRunDetailsPanelHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunDetailsPanelHeightForAngular__update' + this.computeHash([]), () => this.getRunDetailsPanelHeightForAngular__update())
        )).then(__v => this.getRunDetailsPanelHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunDetailsPanelHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunDetailsPanelHeight(__regObsToDomainObj, __regObsToStateVar);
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

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getProblemLines()));
            for(let index = 0; index < array.length; index++) {
                let problemLine = array[index];
                {
                }
            }
        }
    }

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getShownRuns()));
            for(let index = 0; index < array.length; index++) {
                let run = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSelection()));
            for(let index = 0; index < array.length; index++) {
                let selectedRun = array[index];
                {
                }
            }
        }
    }

    async initSelectedRunId() {
        if (!this._selectedRunIdSetExternally){
        }
        await this.initIt1Iterable();
        await this.initIt2Iterable();
        await this.initIt3Iterable();
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
        }
        await this.initSelectedRunId();
    }

    async initDirectionEntry() {
        if (!this._directionEntrySetExternally){
        }
        await this.initDetailsOpen();
    }

    async initSortEntry() {
        if (!this._sortEntrySetExternally){
        }
        await this.initDirectionEntry();
    }

    async initFilterEntry() {
        if (!this._filterEntrySetExternally){
        }
        await this.initSortEntry();
    }

    async initMessageText() {
        if (!this._messageTextSetExternally){
        }
        await this.initFilterEntry();
    }

    async initVerboseLog() {
        if (!this._verboseLogSetExternally){
        }
        await this.initMessageText();
    }

    async initSeedEntry() {
        if (!this._seedEntrySetExternally){
        }
        await this.initVerboseLog();
    }

    async initOrderEntry() {
        if (!this._orderEntrySetExternally){
        }
        await this.initSeedEntry();
    }

    async initBlueEntry() {
        if (!this._blueEntrySetExternally){
        }
        await this.initOrderEntry();
    }

    async initRedEntry() {
        if (!this._redEntrySetExternally){
        }
        await this.initBlueEntry();
    }

    async initRecoveryEntry() {
        if (!this._recoveryEntrySetExternally){
        }
        await this.initRedEntry();
    }

    async initRetriesEntry() {
        if (!this._retriesEntrySetExternally){
        }
        await this.initRecoveryEntry();
    }

    async initNonRecoverableEntry() {
        if (!this._nonRecoverableEntrySetExternally){
        }
        await this.initRetriesEntry();
    }

    async initErrorChanceEntry() {
        if (!this._errorChanceEntrySetExternally){
        }
        await this.initNonRecoverableEntry();
    }

    async initUseHighBay() {
        if (!this._useHighBaySetExternally){
        }
        await this.initErrorChanceEntry();
    }

    async initUseMultiProcessing() {
        if (!this._useMultiProcessingSetExternally){
        }
        await this.initUseHighBay();
    }

    async initUseVacuumGripper2() {
        if (!this._useVacuumGripper2SetExternally){
        }
        await this.initUseMultiProcessing();
    }

    async initUseConveyorBelt() {
        if (!this._useConveyorBeltSetExternally){
        }
        await this.initUseVacuumGripper2();
    }

    async initUseVacuumGripper1() {
        if (!this._useVacuumGripper1SetExternally){
        }
        await this.initUseConveyorBelt();
    }

    async initUseSortingLine() {
        if (!this._useSortingLineSetExternally){
        }
        await this.initUseVacuumGripper1();
    }

    async initFullRun() {
        if (!this._fullRunSetExternally){
        }
        await this.initUseSortingLine();
    }

    async initSpeedEntry() {
        if (!this._speedEntrySetExternally){
        }
        await this.initFullRun();
    }

    async initNameEntry() {
        if (!this._nameEntrySetExternally){
        }
        await this.initSpeedEntry();
    }

    async initSimulations() {
        if (!this._simulationsSetExternally){
            await this.setSimulationsInternal((await GemListUtil.toArraySync((await DtpsManager.getSimulationList()))));
        }
        await this.initNameEntry();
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




