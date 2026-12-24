/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { ActivitySample } from 'ftdt/ActivitySample';
import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';
import { EmptyFtdtObserver } from 'ftdt/EmptyFtdtObserver';
import { FtdtManager } from 'ftdt/FtdtManager';
import { HighBayTwin } from 'ftdt/HighBayTwin';
import { MachineData } from 'ftdt/MachineData';
import { MachineState } from 'ftdt/MachineState';
import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';
import { SimPackage } from 'ftdt/SimPackage';
import { SimulatedTwin } from 'ftdt/SimulatedTwin';
import { SortingLineTwin } from 'ftdt/SortingLineTwin';
import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';
import { ActivitySample_subscribeManagerEvents } from 'ftdt/commands/ActivitySample_subscribeManagerEvents';
import { ConveyorBeltTwin_subscribeManagerEvents } from 'ftdt/commands/ConveyorBeltTwin_subscribeManagerEvents';
import { HighBayTwin_subscribeManagerEvents } from 'ftdt/commands/HighBayTwin_subscribeManagerEvents';
import { MultiProcessingTwin_subscribeManagerEvents } from 'ftdt/commands/MultiProcessingTwin_subscribeManagerEvents';
import { SimPackage_subscribeManagerEvents } from 'ftdt/commands/SimPackage_subscribeManagerEvents';
import { SimulatedTwin_subscribeManagerEvents } from 'ftdt/commands/SimulatedTwin_subscribeManagerEvents';
import { SortingLineTwin_subscribeManagerEvents } from 'ftdt/commands/SortingLineTwin_subscribeManagerEvents';
import { VacuumGripperTwin_subscribeManagerEvents } from 'ftdt/commands/VacuumGripperTwin_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { TimeSeriesData } from '@umlp/charts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class MonitoringTOP extends EmptyFtdtObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = MonitoringTOP.nextId++;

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
            let hash: number = MonitoringTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.Monitoring" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.Monitoring" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _sortingLines: Array<SortingLineTwin>;

    _sortingLinesSetExternally: boolean;

    /*private*/ _vacuumGrippers: Array<VacuumGripperTwin>;

    _vacuumGrippersSetExternally: boolean;

    /*private*/ _conveyorBelts: Array<ConveyorBeltTwin>;

    _conveyorBeltsSetExternally: boolean;

    /*private*/ _multiProcessings: Array<MultiProcessingTwin>;

    _multiProcessingsSetExternally: boolean;

    /*private*/ _highBays: Array<HighBayTwin>;

    _highBaysSetExternally: boolean;

    /*private*/ _activitySamples: Array<ActivitySample>;

    _activitySamplesSetExternally: boolean;

    /*private*/ _simPackages: Array<SimPackage>;

    _simPackagesSetExternally: boolean;

    /*private*/ _simulatedTwins: Array<SimulatedTwin>;

    _simulatedTwinsSetExternally: boolean;

    /*private*/ _detailsOpen: boolean;

    _detailsOpenSetExternally: boolean;

    /*private*/ _selectedMachine: string;

    _selectedMachineSetExternally: boolean;

    public constructor() {
        super();
        if (this._sortingLines === undefined) { this._sortingLines = null; }
        this._sortingLinesSetExternally = false;
        if (this._vacuumGrippers === undefined) { this._vacuumGrippers = null; }
        this._vacuumGrippersSetExternally = false;
        if (this._conveyorBelts === undefined) { this._conveyorBelts = null; }
        this._conveyorBeltsSetExternally = false;
        if (this._multiProcessings === undefined) { this._multiProcessings = null; }
        this._multiProcessingsSetExternally = false;
        if (this._highBays === undefined) { this._highBays = null; }
        this._highBaysSetExternally = false;
        if (this._activitySamples === undefined) { this._activitySamples = null; }
        this._activitySamplesSetExternally = false;
        if (this._simPackages === undefined) { this._simPackages = null; }
        this._simPackagesSetExternally = false;
        if (this._simulatedTwins === undefined) { this._simulatedTwins = null; }
        this._simulatedTwinsSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
        if (this._selectedMachine === undefined) { this._selectedMachine = null; }
        this._selectedMachineSetExternally = false;
    }

    public getSortingLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SortingLineTwin> {
        return this._sortingLines;
    }

    private getSortingLinesForAngular__CachedResult: Array<SortingLineTwin> = undefined;
    public getSortingLinesForAngular__ChangeDetection(): Array<SortingLineTwin> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLinesForAngular__CachedResult === undefined) {
            this.getSortingLinesForAngular__CachedResult = null;
            this.getSortingLinesForAngular__update();
        }
        return this.getSortingLinesForAngular__CachedResult;
    }

    public getSortingLinesForAngular__update(): void {
        
        Promise.resolve(this.getSortingLinesForAngular(
            this.createDomainObserverRegisterFunction('getSortingLinesForAngular__update' + this.computeHash([]), () => this.getSortingLinesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLinesForAngular__update' + this.computeHash([]), () => this.getSortingLinesForAngular__update())
        )).then(__v => this.getSortingLinesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSortingLinesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SortingLineTwin>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLines(__regObsToDomainObj, __regObsToStateVar)), "_sortingLines"))));
    }

    public notifySortingLinesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_sortingLines", "gui.Monitoring" + this.uniqueIdentifier);
        this.getSortingLinesForAngular__update();
    }

    public setSortingLines(val: Array<SortingLineTwin>) {
        this._sortingLinesSetExternally = true;
        this._sortingLines = val;
        this.notifySortingLinesObservers();
    }

    setSortingLinesInternal(val: Array<SortingLineTwin>) {
        this._sortingLines = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getVacuumGrippers(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<VacuumGripperTwin> {
        return this._vacuumGrippers;
    }

    private getVacuumGrippersForAngular__CachedResult: Array<VacuumGripperTwin> = undefined;
    public getVacuumGrippersForAngular__ChangeDetection(): Array<VacuumGripperTwin> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGrippersForAngular__CachedResult === undefined) {
            this.getVacuumGrippersForAngular__CachedResult = null;
            this.getVacuumGrippersForAngular__update();
        }
        return this.getVacuumGrippersForAngular__CachedResult;
    }

    public getVacuumGrippersForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGrippersForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGrippersForAngular__update' + this.computeHash([]), () => this.getVacuumGrippersForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGrippersForAngular__update' + this.computeHash([]), () => this.getVacuumGrippersForAngular__update())
        )).then(__v => this.getVacuumGrippersForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getVacuumGrippersForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<VacuumGripperTwin>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGrippers(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGrippers"))));
    }

    public notifyVacuumGrippersObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGrippers", "gui.Monitoring" + this.uniqueIdentifier);
        this.getVacuumGrippersForAngular__update();
    }

    public setVacuumGrippers(val: Array<VacuumGripperTwin>) {
        this._vacuumGrippersSetExternally = true;
        this._vacuumGrippers = val;
        this.notifyVacuumGrippersObservers();
    }

    setVacuumGrippersInternal(val: Array<VacuumGripperTwin>) {
        this._vacuumGrippers = val;
    }

    public getConveyorBelts(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<ConveyorBeltTwin> {
        return this._conveyorBelts;
    }

    private getConveyorBeltsForAngular__CachedResult: Array<ConveyorBeltTwin> = undefined;
    public getConveyorBeltsForAngular__ChangeDetection(): Array<ConveyorBeltTwin> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltsForAngular__CachedResult === undefined) {
            this.getConveyorBeltsForAngular__CachedResult = null;
            this.getConveyorBeltsForAngular__update();
        }
        return this.getConveyorBeltsForAngular__CachedResult;
    }

    public getConveyorBeltsForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltsForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltsForAngular__update' + this.computeHash([]), () => this.getConveyorBeltsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltsForAngular__update' + this.computeHash([]), () => this.getConveyorBeltsForAngular__update())
        )).then(__v => this.getConveyorBeltsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getConveyorBeltsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<ConveyorBeltTwin>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBelts(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBelts"))));
    }

    public notifyConveyorBeltsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_conveyorBelts", "gui.Monitoring" + this.uniqueIdentifier);
        this.getConveyorBeltsForAngular__update();
    }

    public setConveyorBelts(val: Array<ConveyorBeltTwin>) {
        this._conveyorBeltsSetExternally = true;
        this._conveyorBelts = val;
        this.notifyConveyorBeltsObservers();
    }

    setConveyorBeltsInternal(val: Array<ConveyorBeltTwin>) {
        this._conveyorBelts = val;
    }

    public getMultiProcessings(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<MultiProcessingTwin> {
        return this._multiProcessings;
    }

    private getMultiProcessingsForAngular__CachedResult: Array<MultiProcessingTwin> = undefined;
    public getMultiProcessingsForAngular__ChangeDetection(): Array<MultiProcessingTwin> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingsForAngular__CachedResult === undefined) {
            this.getMultiProcessingsForAngular__CachedResult = null;
            this.getMultiProcessingsForAngular__update();
        }
        return this.getMultiProcessingsForAngular__CachedResult;
    }

    public getMultiProcessingsForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingsForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingsForAngular__update' + this.computeHash([]), () => this.getMultiProcessingsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingsForAngular__update' + this.computeHash([]), () => this.getMultiProcessingsForAngular__update())
        )).then(__v => this.getMultiProcessingsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMultiProcessingsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MultiProcessingTwin>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessings(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessings"))));
    }

    public notifyMultiProcessingsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_multiProcessings", "gui.Monitoring" + this.uniqueIdentifier);
        this.getMultiProcessingsForAngular__update();
    }

    public setMultiProcessings(val: Array<MultiProcessingTwin>) {
        this._multiProcessingsSetExternally = true;
        this._multiProcessings = val;
        this.notifyMultiProcessingsObservers();
    }

    setMultiProcessingsInternal(val: Array<MultiProcessingTwin>) {
        this._multiProcessings = val;
    }

    public getHighBays(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<HighBayTwin> {
        return this._highBays;
    }

    private getHighBaysForAngular__CachedResult: Array<HighBayTwin> = undefined;
    public getHighBaysForAngular__ChangeDetection(): Array<HighBayTwin> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBaysForAngular__CachedResult === undefined) {
            this.getHighBaysForAngular__CachedResult = null;
            this.getHighBaysForAngular__update();
        }
        return this.getHighBaysForAngular__CachedResult;
    }

    public getHighBaysForAngular__update(): void {
        
        Promise.resolve(this.getHighBaysForAngular(
            this.createDomainObserverRegisterFunction('getHighBaysForAngular__update' + this.computeHash([]), () => this.getHighBaysForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBaysForAngular__update' + this.computeHash([]), () => this.getHighBaysForAngular__update())
        )).then(__v => this.getHighBaysForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getHighBaysForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<HighBayTwin>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBays(__regObsToDomainObj, __regObsToStateVar)), "_highBays"))));
    }

    public notifyHighBaysObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_highBays", "gui.Monitoring" + this.uniqueIdentifier);
        this.getHighBaysForAngular__update();
    }

    public setHighBays(val: Array<HighBayTwin>) {
        this._highBaysSetExternally = true;
        this._highBays = val;
        this.notifyHighBaysObservers();
    }

    setHighBaysInternal(val: Array<HighBayTwin>) {
        this._highBays = val;
    }

    public getActivitySamples(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<ActivitySample> {
        return this._activitySamples;
    }

    private getActivitySamplesForAngular__CachedResult: Array<ActivitySample> = undefined;
    public getActivitySamplesForAngular__ChangeDetection(): Array<ActivitySample> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActivitySamplesForAngular__CachedResult === undefined) {
            this.getActivitySamplesForAngular__CachedResult = null;
            this.getActivitySamplesForAngular__update();
        }
        return this.getActivitySamplesForAngular__CachedResult;
    }

    public getActivitySamplesForAngular__update(): void {
        
        Promise.resolve(this.getActivitySamplesForAngular(
            this.createDomainObserverRegisterFunction('getActivitySamplesForAngular__update' + this.computeHash([]), () => this.getActivitySamplesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActivitySamplesForAngular__update' + this.computeHash([]), () => this.getActivitySamplesForAngular__update())
        )).then(__v => this.getActivitySamplesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getActivitySamplesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<ActivitySample>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getActivitySamples(__regObsToDomainObj, __regObsToStateVar)), "_activitySamples"))));
    }

    public notifyActivitySamplesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_activitySamples", "gui.Monitoring" + this.uniqueIdentifier);
        this.getActivitySamplesForAngular__update();
    }

    public setActivitySamples(val: Array<ActivitySample>) {
        this._activitySamplesSetExternally = true;
        this._activitySamples = val;
        this.notifyActivitySamplesObservers();
    }

    setActivitySamplesInternal(val: Array<ActivitySample>) {
        this._activitySamples = val;
    }

    public getSimPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimPackage> {
        return this._simPackages;
    }

    private getSimPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getSimPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimPackagesForAngular__CachedResult === undefined) {
            this.getSimPackagesForAngular__CachedResult = null;
            this.getSimPackagesForAngular__update();
        }
        return this.getSimPackagesForAngular__CachedResult;
    }

    public getSimPackagesForAngular__update(): void {
        
        Promise.resolve(this.getSimPackagesForAngular(
            this.createDomainObserverRegisterFunction('getSimPackagesForAngular__update' + this.computeHash([]), () => this.getSimPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimPackagesForAngular__update' + this.computeHash([]), () => this.getSimPackagesForAngular__update())
        )).then(__v => this.getSimPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSimPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))));
    }

    public notifySimPackagesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simPackages", "gui.Monitoring" + this.uniqueIdentifier);
        this.getSimPackagesForAngular__update();
    }

    public setSimPackages(val: Array<SimPackage>) {
        this._simPackagesSetExternally = true;
        this._simPackages = val;
        this.notifySimPackagesObservers();
    }

    setSimPackagesInternal(val: Array<SimPackage>) {
        this._simPackages = val;
    }

    public getSimulatedTwins(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimulatedTwin> {
        return this._simulatedTwins;
    }

    private getSimulatedTwinsForAngular__CachedResult: Array<SimulatedTwin> = undefined;
    public getSimulatedTwinsForAngular__ChangeDetection(): Array<SimulatedTwin> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulatedTwinsForAngular__CachedResult === undefined) {
            this.getSimulatedTwinsForAngular__CachedResult = null;
            this.getSimulatedTwinsForAngular__update();
        }
        return this.getSimulatedTwinsForAngular__CachedResult;
    }

    public getSimulatedTwinsForAngular__update(): void {
        
        Promise.resolve(this.getSimulatedTwinsForAngular(
            this.createDomainObserverRegisterFunction('getSimulatedTwinsForAngular__update' + this.computeHash([]), () => this.getSimulatedTwinsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulatedTwinsForAngular__update' + this.computeHash([]), () => this.getSimulatedTwinsForAngular__update())
        )).then(__v => this.getSimulatedTwinsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSimulatedTwinsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulatedTwin>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))));
    }

    public notifySimulatedTwinsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simulatedTwins", "gui.Monitoring" + this.uniqueIdentifier);
        this.getSimulatedTwinsForAngular__update();
    }

    public setSimulatedTwins(val: Array<SimulatedTwin>) {
        this._simulatedTwinsSetExternally = true;
        this._simulatedTwins = val;
        this.notifySimulatedTwinsObservers();
    }

    setSimulatedTwinsInternal(val: Array<SimulatedTwin>) {
        this._simulatedTwins = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_detailsOpen", "gui.Monitoring" + this.uniqueIdentifier);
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

    public getSelectedMachine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._selectedMachine;
    }

    private getSelectedMachineForAngular__CachedResult: string = undefined;
    public getSelectedMachineForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSelectedMachineForAngular__CachedResult === undefined) {
            this.getSelectedMachineForAngular__CachedResult = null;
            this.getSelectedMachineForAngular__update();
        }
        return this.getSelectedMachineForAngular__CachedResult;
    }

    public getSelectedMachineForAngular__update(): void {
        
        Promise.resolve(this.getSelectedMachineForAngular(
            this.createDomainObserverRegisterFunction('getSelectedMachineForAngular__update' + this.computeHash([]), () => this.getSelectedMachineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSelectedMachineForAngular__update' + this.computeHash([]), () => this.getSelectedMachineForAngular__update())
        )).then(__v => this.getSelectedMachineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSelectedMachineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSelectedMachine(__regObsToDomainObj, __regObsToStateVar), "_selectedMachine");
    }

    public notifySelectedMachineObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_selectedMachine", "gui.Monitoring" + this.uniqueIdentifier);
        this.getSelectedMachineForAngular__update();
    }

    public setSelectedMachine(val: string) {
        this._selectedMachineSetExternally = true;
        this._selectedMachine = val;
        this.notifySelectedMachineObservers();
    }

    setSelectedMachineInternal(val: string) {
        this._selectedMachine = val;
    }

    public getTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "FT-DT";
        return val_$;
    }

    private getTitleValueForAngular__CachedResult: string = undefined;
    public getTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTitleValueForAngular__CachedResult === undefined) {
            this.getTitleValueForAngular__CachedResult = null;
            this.getTitleValueForAngular__update();
        }
        return this.getTitleValueForAngular__CachedResult;
    }

    public getTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getTitleValueForAngular__update' + this.computeHash([]), () => this.getTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTitleValueForAngular__update' + this.computeHash([]), () => this.getTitleValueForAngular__update())
        )).then(__v => this.getTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTitleSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getTitleSizeForAngular__CachedResult: string = undefined;
    public getTitleSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTitleSizeForAngular__CachedResult === undefined) {
            this.getTitleSizeForAngular__CachedResult = null;
            this.getTitleSizeForAngular__update();
        }
        return this.getTitleSizeForAngular__CachedResult;
    }

    public getTitleSizeForAngular__update(): void {
        
        Promise.resolve(this.getTitleSizeForAngular(
            this.createDomainObserverRegisterFunction('getTitleSizeForAngular__update' + this.computeHash([]), () => this.getTitleSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTitleSizeForAngular__update' + this.computeHash([]), () => this.getTitleSizeForAngular__update())
        )).then(__v => this.getTitleSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTitleSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTitleSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTitleWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getTitleWidthForAngular__CachedResult: string = undefined;
    public getTitleWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTitleWidthForAngular__CachedResult === undefined) {
            this.getTitleWidthForAngular__CachedResult = null;
            this.getTitleWidthForAngular__update();
        }
        return this.getTitleWidthForAngular__CachedResult;
    }

    public getTitleWidthForAngular__update(): void {
        
        Promise.resolve(this.getTitleWidthForAngular(
            this.createDomainObserverRegisterFunction('getTitleWidthForAngular__update' + this.computeHash([]), () => this.getTitleWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTitleWidthForAngular__update' + this.computeHash([]), () => this.getTitleWidthForAngular__update())
        )).then(__v => this.getTitleWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTitleWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTitleWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSourceText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getDataSourceValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getSourceText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDataSourceValueForAngular__CachedResult: string = undefined;
    public getDataSourceValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDataSourceValueForAngular__CachedResult === undefined) {
            this.getDataSourceValueForAngular__CachedResult = null;
            this.getDataSourceValueForAngular__update();
        }
        return this.getDataSourceValueForAngular__CachedResult;
    }

    public getDataSourceValueForAngular__update(): void {
        
        Promise.resolve(this.getDataSourceValueForAngular(
            this.createDomainObserverRegisterFunction('getDataSourceValueForAngular__update' + this.computeHash([]), () => this.getDataSourceValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDataSourceValueForAngular__update' + this.computeHash([]), () => this.getDataSourceValueForAngular__update())
        )).then(__v => this.getDataSourceValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getDataSourceValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getDataSourceValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDataSourceWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDataSourceWidthForAngular__CachedResult: string = undefined;
    public getDataSourceWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDataSourceWidthForAngular__CachedResult === undefined) {
            this.getDataSourceWidthForAngular__CachedResult = null;
            this.getDataSourceWidthForAngular__update();
        }
        return this.getDataSourceWidthForAngular__CachedResult;
    }

    public getDataSourceWidthForAngular__update(): void {
        
        Promise.resolve(this.getDataSourceWidthForAngular(
            this.createDomainObserverRegisterFunction('getDataSourceWidthForAngular__update' + this.computeHash([]), () => this.getDataSourceWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDataSourceWidthForAngular__update' + this.computeHash([]), () => this.getDataSourceWidthForAngular__update())
        )).then(__v => this.getDataSourceWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDataSourceWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDataSourceWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getHeaderColGapForAngular__CachedResult: string = undefined;
    public getHeaderColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderColGapForAngular__CachedResult === undefined) {
            this.getHeaderColGapForAngular__CachedResult = null;
            this.getHeaderColGapForAngular__update();
        }
        return this.getHeaderColGapForAngular__CachedResult;
    }

    public getHeaderColGapForAngular__update(): void {
        
        Promise.resolve(this.getHeaderColGapForAngular(
            this.createDomainObserverRegisterFunction('getHeaderColGapForAngular__update' + this.computeHash([]), () => this.getHeaderColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderColGapForAngular__update' + this.computeHash([]), () => this.getHeaderColGapForAngular__update())
        )).then(__v => this.getHeaderColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bottom";
        return val_$;
    }

    private getHeaderVAlignForAngular__CachedResult: string = undefined;
    public getHeaderVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderVAlignForAngular__CachedResult === undefined) {
            this.getHeaderVAlignForAngular__CachedResult = null;
            this.getHeaderVAlignForAngular__update();
        }
        return this.getHeaderVAlignForAngular__CachedResult;
    }

    public getHeaderVAlignForAngular__update(): void {
        
        Promise.resolve(this.getHeaderVAlignForAngular(
            this.createDomainObserverRegisterFunction('getHeaderVAlignForAngular__update' + this.computeHash([]), () => this.getHeaderVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderVAlignForAngular__update' + this.computeHash([]), () => this.getHeaderVAlignForAngular__update())
        )).then(__v => this.getHeaderVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSortingLine01State(val_$_$0: Array<SortingLineTwin>, val_$_$1: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return null;
    }

    public async getVacuumGripper02State(val_$_$0: Array<VacuumGripperTwin>, val_$_$1: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return null;
    }

    public async getConveyorBelt01State(val_$_$0: Array<ConveyorBeltTwin>, val_$_$1: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return null;
    }

    public async getVacuumGripper01State(val_$_$0: Array<VacuumGripperTwin>, val_$_$1: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return null;
    }

    public async getMultiProcessing01State(val_$_$0: Array<MultiProcessingTwin>, val_$_$1: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return null;
    }

    public async getHighBay01State(val_$_$0: Array<HighBayTwin>, val_$_$1: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return null;
    }

    public async getLinePackages(val_$_$0: Array<SimPackage>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return null;
    }

    public async getSchematicSortingLine01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        if (false){
            return null;
        }
        const val_$: MachineState = await this.getSortingLine01State((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLines(__regObsToDomainObj, __regObsToStateVar)), "_sortingLines"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSchematicSortingLine01StateForAngular__CachedResult: MachineState = undefined;
    public getSchematicSortingLine01StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicSortingLine01StateForAngular__CachedResult === undefined) {
            this.getSchematicSortingLine01StateForAngular__CachedResult = null;
            this.getSchematicSortingLine01StateForAngular__update();
        }
        return this.getSchematicSortingLine01StateForAngular__CachedResult;
    }

    public getSchematicSortingLine01StateForAngular__update(): void {
        
        Promise.resolve(this.getSchematicSortingLine01StateForAngular(
            this.createDomainObserverRegisterFunction('getSchematicSortingLine01StateForAngular__update' + this.computeHash([]), () => this.getSchematicSortingLine01StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicSortingLine01StateForAngular__update' + this.computeHash([]), () => this.getSchematicSortingLine01StateForAngular__update())
        )).then(__v => this.getSchematicSortingLine01StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchematicSortingLine01StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getSchematicSortingLine01State(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSchematicVacuumGripper02State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        if (false){
            return null;
        }
        const val_$: MachineState = await this.getVacuumGripper02State((await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGrippers(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGrippers"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSchematicVacuumGripper02StateForAngular__CachedResult: MachineState = undefined;
    public getSchematicVacuumGripper02StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicVacuumGripper02StateForAngular__CachedResult === undefined) {
            this.getSchematicVacuumGripper02StateForAngular__CachedResult = null;
            this.getSchematicVacuumGripper02StateForAngular__update();
        }
        return this.getSchematicVacuumGripper02StateForAngular__CachedResult;
    }

    public getSchematicVacuumGripper02StateForAngular__update(): void {
        
        Promise.resolve(this.getSchematicVacuumGripper02StateForAngular(
            this.createDomainObserverRegisterFunction('getSchematicVacuumGripper02StateForAngular__update' + this.computeHash([]), () => this.getSchematicVacuumGripper02StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicVacuumGripper02StateForAngular__update' + this.computeHash([]), () => this.getSchematicVacuumGripper02StateForAngular__update())
        )).then(__v => this.getSchematicVacuumGripper02StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchematicVacuumGripper02StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getSchematicVacuumGripper02State(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSchematicConveyorBelt01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        if (false){
            return null;
        }
        const val_$: MachineState = await this.getConveyorBelt01State((await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBelts(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBelts"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSchematicConveyorBelt01StateForAngular__CachedResult: MachineState = undefined;
    public getSchematicConveyorBelt01StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicConveyorBelt01StateForAngular__CachedResult === undefined) {
            this.getSchematicConveyorBelt01StateForAngular__CachedResult = null;
            this.getSchematicConveyorBelt01StateForAngular__update();
        }
        return this.getSchematicConveyorBelt01StateForAngular__CachedResult;
    }

    public getSchematicConveyorBelt01StateForAngular__update(): void {
        
        Promise.resolve(this.getSchematicConveyorBelt01StateForAngular(
            this.createDomainObserverRegisterFunction('getSchematicConveyorBelt01StateForAngular__update' + this.computeHash([]), () => this.getSchematicConveyorBelt01StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicConveyorBelt01StateForAngular__update' + this.computeHash([]), () => this.getSchematicConveyorBelt01StateForAngular__update())
        )).then(__v => this.getSchematicConveyorBelt01StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchematicConveyorBelt01StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getSchematicConveyorBelt01State(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSchematicVacuumGripper01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        if (false){
            return null;
        }
        const val_$: MachineState = await this.getVacuumGripper01State((await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGrippers(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGrippers"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSchematicVacuumGripper01StateForAngular__CachedResult: MachineState = undefined;
    public getSchematicVacuumGripper01StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicVacuumGripper01StateForAngular__CachedResult === undefined) {
            this.getSchematicVacuumGripper01StateForAngular__CachedResult = null;
            this.getSchematicVacuumGripper01StateForAngular__update();
        }
        return this.getSchematicVacuumGripper01StateForAngular__CachedResult;
    }

    public getSchematicVacuumGripper01StateForAngular__update(): void {
        
        Promise.resolve(this.getSchematicVacuumGripper01StateForAngular(
            this.createDomainObserverRegisterFunction('getSchematicVacuumGripper01StateForAngular__update' + this.computeHash([]), () => this.getSchematicVacuumGripper01StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicVacuumGripper01StateForAngular__update' + this.computeHash([]), () => this.getSchematicVacuumGripper01StateForAngular__update())
        )).then(__v => this.getSchematicVacuumGripper01StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchematicVacuumGripper01StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getSchematicVacuumGripper01State(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSchematicMultiProcessing01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        if (false){
            return null;
        }
        const val_$: MachineState = await this.getMultiProcessing01State((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessings(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessings"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSchematicMultiProcessing01StateForAngular__CachedResult: MachineState = undefined;
    public getSchematicMultiProcessing01StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicMultiProcessing01StateForAngular__CachedResult === undefined) {
            this.getSchematicMultiProcessing01StateForAngular__CachedResult = null;
            this.getSchematicMultiProcessing01StateForAngular__update();
        }
        return this.getSchematicMultiProcessing01StateForAngular__CachedResult;
    }

    public getSchematicMultiProcessing01StateForAngular__update(): void {
        
        Promise.resolve(this.getSchematicMultiProcessing01StateForAngular(
            this.createDomainObserverRegisterFunction('getSchematicMultiProcessing01StateForAngular__update' + this.computeHash([]), () => this.getSchematicMultiProcessing01StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicMultiProcessing01StateForAngular__update' + this.computeHash([]), () => this.getSchematicMultiProcessing01StateForAngular__update())
        )).then(__v => this.getSchematicMultiProcessing01StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchematicMultiProcessing01StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getSchematicMultiProcessing01State(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSchematicHighBay01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        if (false){
            return null;
        }
        const val_$: MachineState = await this.getHighBay01State((await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBays(__regObsToDomainObj, __regObsToStateVar)), "_highBays"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSchematicHighBay01StateForAngular__CachedResult: MachineState = undefined;
    public getSchematicHighBay01StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicHighBay01StateForAngular__CachedResult === undefined) {
            this.getSchematicHighBay01StateForAngular__CachedResult = null;
            this.getSchematicHighBay01StateForAngular__update();
        }
        return this.getSchematicHighBay01StateForAngular__CachedResult;
    }

    public getSchematicHighBay01StateForAngular__update(): void {
        
        Promise.resolve(this.getSchematicHighBay01StateForAngular(
            this.createDomainObserverRegisterFunction('getSchematicHighBay01StateForAngular__update' + this.computeHash([]), () => this.getSchematicHighBay01StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicHighBay01StateForAngular__update' + this.computeHash([]), () => this.getSchematicHighBay01StateForAngular__update())
        )).then(__v => this.getSchematicHighBay01StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchematicHighBay01StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getSchematicHighBay01State(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSchematicPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        const val_$: Array<SimPackage> = (await GemListUtil.toArraySync(await this.getLinePackages((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSchematicPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getSchematicPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicPackagesForAngular__CachedResult === undefined) {
            this.getSchematicPackagesForAngular__CachedResult = null;
            this.getSchematicPackagesForAngular__update();
        }
        return this.getSchematicPackagesForAngular__CachedResult;
    }

    public getSchematicPackagesForAngular__update(): void {
        
        Promise.resolve(this.getSchematicPackagesForAngular(
            this.createDomainObserverRegisterFunction('getSchematicPackagesForAngular__update' + this.computeHash([]), () => this.getSchematicPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicPackagesForAngular__update' + this.computeHash([]), () => this.getSchematicPackagesForAngular__update())
        )).then(__v => this.getSchematicPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchematicPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSchematicPackages(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getLiveTwins(val_$_$0: Array<SortingLineTwin>, val_$_$1: Array<VacuumGripperTwin>, val_$_$2: Array<ConveyorBeltTwin>, val_$_$3: Array<MultiProcessingTwin>, val_$_$4: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MachineData>> {
        return null;
    }

    public openDetails(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public async getStateText(val_$_$0: MachineData, val_$_$1: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getMachineStateValue(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(twin);
        if (false){
            return null;
        }
        const val_$: string = await this.getStateText(twin, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineStateValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineStateValueForAngular__ChangeDetection(twin: MachineData): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineStateValueForAngular__CachedResult.get([twin.getGemId()]) === undefined) {
            this.getMachineStateValueForAngular__CachedResult.set([twin.getGemId()], null);
            this.getMachineStateValueForAngular__update(twin);
        }
        return this.getMachineStateValueForAngular__CachedResult.get([twin.getGemId()]);
    }

    public getMachineStateValueForAngular__update(twin: MachineData): void {
        
        Promise.resolve(this.getMachineStateValueForAngular(twin,
            this.createDomainObserverRegisterFunction('getMachineStateValueForAngular__update' + this.computeHash([twin]), () => this.getMachineStateValueForAngular__update(twin)),
            this.createStateVarObserverRegisterFunction('getMachineStateValueForAngular__update' + this.computeHash([twin]), () => this.getMachineStateValueForAngular__update(twin))
        )).then(__v => this.getMachineStateValueForAngular__CachedResult.set([twin.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getMachineStateValueForAngular(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(twin);
        return await this.getMachineStateValue(twin, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getSummary(val_$_$0: MachineData, val_$_$1: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getMachineSummaryValue(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(twin);
        if (false){
            return null;
        }
        const val_$: string = await this.getSummary(twin, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineSummaryValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineSummaryValueForAngular__ChangeDetection(twin: MachineData): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineSummaryValueForAngular__CachedResult.get([twin.getGemId()]) === undefined) {
            this.getMachineSummaryValueForAngular__CachedResult.set([twin.getGemId()], null);
            this.getMachineSummaryValueForAngular__update(twin);
        }
        return this.getMachineSummaryValueForAngular__CachedResult.get([twin.getGemId()]);
    }

    public getMachineSummaryValueForAngular__update(twin: MachineData): void {
        
        Promise.resolve(this.getMachineSummaryValueForAngular(twin,
            this.createDomainObserverRegisterFunction('getMachineSummaryValueForAngular__update' + this.computeHash([twin]), () => this.getMachineSummaryValueForAngular__update(twin)),
            this.createStateVarObserverRegisterFunction('getMachineSummaryValueForAngular__update' + this.computeHash([twin]), () => this.getMachineSummaryValueForAngular__update(twin))
        )).then(__v => this.getMachineSummaryValueForAngular__CachedResult.set([twin.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getMachineSummaryValueForAngular(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(twin);
        return await this.getMachineSummaryValue(twin, __regObsToDomainObj, __regObsToStateVar);
    }

    public async computeActivityData(val_$_$0: string, val_$_$1: Array<ActivitySample>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        return null;
    }

    public getActivityChartViewPort(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        if (false){
            return null;
        }
        const val_$: string = "60p";
        return val_$;
    }

    private getActivityChartViewPortForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getActivityChartViewPortForAngular__ChangeDetection(twin: MachineData): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActivityChartViewPortForAngular__CachedResult.get([twin.getGemId()]) === undefined) {
            this.getActivityChartViewPortForAngular__CachedResult.set([twin.getGemId()], null);
            this.getActivityChartViewPortForAngular__update(twin);
        }
        return this.getActivityChartViewPortForAngular__CachedResult.get([twin.getGemId()]);
    }

    public getActivityChartViewPortForAngular__update(twin: MachineData): void {
        
        Promise.resolve(this.getActivityChartViewPortForAngular(twin,
            this.createDomainObserverRegisterFunction('getActivityChartViewPortForAngular__update' + this.computeHash([twin]), () => this.getActivityChartViewPortForAngular__update(twin)),
            this.createStateVarObserverRegisterFunction('getActivityChartViewPortForAngular__update' + this.computeHash([twin]), () => this.getActivityChartViewPortForAngular__update(twin))
        )).then(__v => this.getActivityChartViewPortForAngular__CachedResult.set([twin.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getActivityChartViewPortForAngular(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        return this.getActivityChartViewPort(twin, __regObsToDomainObj, __regObsToStateVar);
    }

    public getActivityChartHeight(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        if (false){
            return null;
        }
        const val_$: string = "150px";
        return val_$;
    }

    private getActivityChartHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getActivityChartHeightForAngular__ChangeDetection(twin: MachineData): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActivityChartHeightForAngular__CachedResult.get([twin.getGemId()]) === undefined) {
            this.getActivityChartHeightForAngular__CachedResult.set([twin.getGemId()], null);
            this.getActivityChartHeightForAngular__update(twin);
        }
        return this.getActivityChartHeightForAngular__CachedResult.get([twin.getGemId()]);
    }

    public getActivityChartHeightForAngular__update(twin: MachineData): void {
        
        Promise.resolve(this.getActivityChartHeightForAngular(twin,
            this.createDomainObserverRegisterFunction('getActivityChartHeightForAngular__update' + this.computeHash([twin]), () => this.getActivityChartHeightForAngular__update(twin)),
            this.createStateVarObserverRegisterFunction('getActivityChartHeightForAngular__update' + this.computeHash([twin]), () => this.getActivityChartHeightForAngular__update(twin))
        )).then(__v => this.getActivityChartHeightForAngular__CachedResult.set([twin.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getActivityChartHeightForAngular(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        return this.getActivityChartHeight(twin, __regObsToDomainObj, __regObsToStateVar);
    }

    public getActivityChartHideLiveDataToggle(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(twin);
        if (false){
            return null;
        }
        const val_$: boolean = true;
        return val_$;
    }

    private getActivityChartHideLiveDataToggleForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getActivityChartHideLiveDataToggleForAngular__ChangeDetection(twin: MachineData): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActivityChartHideLiveDataToggleForAngular__CachedResult.get([twin.getGemId()]) === undefined) {
            this.getActivityChartHideLiveDataToggleForAngular__CachedResult.set([twin.getGemId()], null);
            this.getActivityChartHideLiveDataToggleForAngular__update(twin);
        }
        return this.getActivityChartHideLiveDataToggleForAngular__CachedResult.get([twin.getGemId()]);
    }

    public getActivityChartHideLiveDataToggleForAngular__update(twin: MachineData): void {
        
        Promise.resolve(this.getActivityChartHideLiveDataToggleForAngular(twin,
            this.createDomainObserverRegisterFunction('getActivityChartHideLiveDataToggleForAngular__update' + this.computeHash([twin]), () => this.getActivityChartHideLiveDataToggleForAngular__update(twin)),
            this.createStateVarObserverRegisterFunction('getActivityChartHideLiveDataToggleForAngular__update' + this.computeHash([twin]), () => this.getActivityChartHideLiveDataToggleForAngular__update(twin))
        )).then(__v => this.getActivityChartHideLiveDataToggleForAngular__CachedResult.set([twin.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getActivityChartHideLiveDataToggleForAngular(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(twin);
        return this.getActivityChartHideLiveDataToggle(twin, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getActivityChartData(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        __regObsToDomainObj(twin);
        if (false || twin == null){
            return null;
        }
        const val_$: TimeSeriesData = await this.computeActivityData(twin.getMachineName(), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getActivitySamples(__regObsToDomainObj, __regObsToStateVar)), "_activitySamples"))), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getActivityChartDataForAngular__CachedResult: ManyKeysMap<any, TimeSeriesData> = new ManyKeysMap()
    public getActivityChartDataForAngular__ChangeDetection(twin: MachineData): TimeSeriesData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActivityChartDataForAngular__CachedResult.get([twin.getGemId()]) === undefined) {
            this.getActivityChartDataForAngular__CachedResult.set([twin.getGemId()], null);
            this.getActivityChartDataForAngular__update(twin);
        }
        return this.getActivityChartDataForAngular__CachedResult.get([twin.getGemId()]);
    }

    public getActivityChartDataForAngular__update(twin: MachineData): void {
        
        Promise.resolve(this.getActivityChartDataForAngular(twin,
            this.createDomainObserverRegisterFunction('getActivityChartDataForAngular__update' + this.computeHash([twin]), () => this.getActivityChartDataForAngular__update(twin)),
            this.createStateVarObserverRegisterFunction('getActivityChartDataForAngular__update' + this.computeHash([twin]), () => this.getActivityChartDataForAngular__update(twin))
        )).then(__v => this.getActivityChartDataForAngular__CachedResult.set([twin.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getActivityChartDataForAngular(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        __regObsToDomainObj(twin);
        return await this.getActivityChartData(twin, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGemColumn2RowGap(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getGemColumn2RowGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemColumn2RowGapForAngular__ChangeDetection(twin: MachineData): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemColumn2RowGapForAngular__CachedResult.get([twin.getGemId()]) === undefined) {
            this.getGemColumn2RowGapForAngular__CachedResult.set([twin.getGemId()], null);
            this.getGemColumn2RowGapForAngular__update(twin);
        }
        return this.getGemColumn2RowGapForAngular__CachedResult.get([twin.getGemId()]);
    }

    public getGemColumn2RowGapForAngular__update(twin: MachineData): void {
        
        Promise.resolve(this.getGemColumn2RowGapForAngular(twin,
            this.createDomainObserverRegisterFunction('getGemColumn2RowGapForAngular__update' + this.computeHash([twin]), () => this.getGemColumn2RowGapForAngular__update(twin)),
            this.createStateVarObserverRegisterFunction('getGemColumn2RowGapForAngular__update' + this.computeHash([twin]), () => this.getGemColumn2RowGapForAngular__update(twin))
        )).then(__v => this.getGemColumn2RowGapForAngular__CachedResult.set([twin.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGemColumn2RowGapForAngular(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        return this.getGemColumn2RowGap(twin, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinePanelTitle(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        if (false || twin == null){
            return null;
        }
        const val_$: string = twin.getMachineName();
        return val_$;
    }

    private getMachinePanelTitleForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachinePanelTitleForAngular__ChangeDetection(twin: MachineData): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinePanelTitleForAngular__CachedResult.get([twin.getGemId()]) === undefined) {
            this.getMachinePanelTitleForAngular__CachedResult.set([twin.getGemId()], null);
            this.getMachinePanelTitleForAngular__update(twin);
        }
        return this.getMachinePanelTitleForAngular__CachedResult.get([twin.getGemId()]);
    }

    public getMachinePanelTitleForAngular__update(twin: MachineData): void {
        
        Promise.resolve(this.getMachinePanelTitleForAngular(twin,
            this.createDomainObserverRegisterFunction('getMachinePanelTitleForAngular__update' + this.computeHash([twin]), () => this.getMachinePanelTitleForAngular__update(twin)),
            this.createStateVarObserverRegisterFunction('getMachinePanelTitleForAngular__update' + this.computeHash([twin]), () => this.getMachinePanelTitleForAngular__update(twin))
        )).then(__v => this.getMachinePanelTitleForAngular__CachedResult.set([twin.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachinePanelTitleForAngular(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        return this.getMachinePanelTitle(twin, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinePanelWidth(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getMachinePanelWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachinePanelWidthForAngular__ChangeDetection(twin: MachineData): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinePanelWidthForAngular__CachedResult.get([twin.getGemId()]) === undefined) {
            this.getMachinePanelWidthForAngular__CachedResult.set([twin.getGemId()], null);
            this.getMachinePanelWidthForAngular__update(twin);
        }
        return this.getMachinePanelWidthForAngular__CachedResult.get([twin.getGemId()]);
    }

    public getMachinePanelWidthForAngular__update(twin: MachineData): void {
        
        Promise.resolve(this.getMachinePanelWidthForAngular(twin,
            this.createDomainObserverRegisterFunction('getMachinePanelWidthForAngular__update' + this.computeHash([twin]), () => this.getMachinePanelWidthForAngular__update(twin)),
            this.createStateVarObserverRegisterFunction('getMachinePanelWidthForAngular__update' + this.computeHash([twin]), () => this.getMachinePanelWidthForAngular__update(twin))
        )).then(__v => this.getMachinePanelWidthForAngular__CachedResult.set([twin.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachinePanelWidthForAngular(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        return this.getMachinePanelWidth(twin, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineCardWidth(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        if (false){
            return null;
        }
        const val_$: string = "28rem";
        return val_$;
    }

    private getMachineCardWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineCardWidthForAngular__ChangeDetection(twin: MachineData): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineCardWidthForAngular__CachedResult.get([twin.getGemId()]) === undefined) {
            this.getMachineCardWidthForAngular__CachedResult.set([twin.getGemId()], null);
            this.getMachineCardWidthForAngular__update(twin);
        }
        return this.getMachineCardWidthForAngular__CachedResult.get([twin.getGemId()]);
    }

    public getMachineCardWidthForAngular__update(twin: MachineData): void {
        
        Promise.resolve(this.getMachineCardWidthForAngular(twin,
            this.createDomainObserverRegisterFunction('getMachineCardWidthForAngular__update' + this.computeHash([twin]), () => this.getMachineCardWidthForAngular__update(twin)),
            this.createStateVarObserverRegisterFunction('getMachineCardWidthForAngular__update' + this.computeHash([twin]), () => this.getMachineCardWidthForAngular__update(twin))
        )).then(__v => this.getMachineCardWidthForAngular__CachedResult.set([twin.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachineCardWidthForAngular(twin: MachineData, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(twin);
        return this.getMachineCardWidth(twin, __regObsToDomainObj, __regObsToStateVar);
    }

    public machineCardLeftClick(event_$: void, twin: MachineData) {
        if (this.openDetails(twin.getMachineName()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(twin.getMachineName()));
        }
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MachineData>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getLiveTwins((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLines(__regObsToDomainObj, __regObsToStateVar)), "_sortingLines"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGrippers(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGrippers"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBelts(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBelts"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessings(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessings"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBays(__regObsToDomainObj, __regObsToStateVar)), "_highBays"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt1IterableForAngular__CachedResult: Array<MachineData> = undefined;
    public getIt1IterableForAngular__ChangeDetection(): Array<MachineData> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MachineData>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getCardRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getCardRowWrapForAngular__CachedResult: string = undefined;
    public getCardRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardRowWrapForAngular__CachedResult === undefined) {
            this.getCardRowWrapForAngular__CachedResult = null;
            this.getCardRowWrapForAngular__update();
        }
        return this.getCardRowWrapForAngular__CachedResult;
    }

    public getCardRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getCardRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getCardRowWrapForAngular__update' + this.computeHash([]), () => this.getCardRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardRowWrapForAngular__update' + this.computeHash([]), () => this.getCardRowWrapForAngular__update())
        )).then(__v => this.getCardRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getCardRowColGapForAngular__CachedResult: string = undefined;
    public getCardRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardRowColGapForAngular__CachedResult === undefined) {
            this.getCardRowColGapForAngular__CachedResult = null;
            this.getCardRowColGapForAngular__update();
        }
        return this.getCardRowColGapForAngular__CachedResult;
    }

    public getCardRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getCardRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getCardRowColGapForAngular__update' + this.computeHash([]), () => this.getCardRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardRowColGapForAngular__update' + this.computeHash([]), () => this.getCardRowColGapForAngular__update())
        )).then(__v => this.getCardRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getCardRowRowGapForAngular__CachedResult: string = undefined;
    public getCardRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardRowRowGapForAngular__CachedResult === undefined) {
            this.getCardRowRowGapForAngular__CachedResult = null;
            this.getCardRowRowGapForAngular__update();
        }
        return this.getCardRowRowGapForAngular__CachedResult;
    }

    public getCardRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getCardRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getCardRowRowGapForAngular__update' + this.computeHash([]), () => this.getCardRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardRowRowGapForAngular__update' + this.computeHash([]), () => this.getCardRowRowGapForAngular__update())
        )).then(__v => this.getCardRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDetailLines(val_$_$0: string, val_$_$1: Array<SortingLineTwin>, val_$_$2: Array<VacuumGripperTwin>, val_$_$3: Array<ConveyorBeltTwin>, val_$_$4: Array<MultiProcessingTwin>, val_$_$5: Array<HighBayTwin>, val_$_$6: Array<SimulatedTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getDetailLineValue(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = line;
        return val_$;
    }

    private getDetailLineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailLineValueForAngular__ChangeDetection(line: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailLineValueForAngular__CachedResult.get([line]) === undefined) {
            this.getDetailLineValueForAngular__CachedResult.set([line], null);
            this.getDetailLineValueForAngular__update(line);
        }
        return this.getDetailLineValueForAngular__CachedResult.get([line]);
    }

    public getDetailLineValueForAngular__update(line: string): void {
        
        Promise.resolve(this.getDetailLineValueForAngular(line,
            this.createDomainObserverRegisterFunction('getDetailLineValueForAngular__update' + this.computeHash([line]), () => this.getDetailLineValueForAngular__update(line)),
            this.createStateVarObserverRegisterFunction('getDetailLineValueForAngular__update' + this.computeHash([line]), () => this.getDetailLineValueForAngular__update(line))
        )).then(__v => this.getDetailLineValueForAngular__CachedResult.set([line], __v === undefined ? null : __v));
    }

    /*private*/ getDetailLineValueForAngular(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailLineValue(line, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt4Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getDetailLines(__regObsToStateVar(this.getSelectedMachine(__regObsToDomainObj, __regObsToStateVar), "_selectedMachine"), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLines(__regObsToDomainObj, __regObsToStateVar)), "_sortingLines"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGrippers(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGrippers"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBelts(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBelts"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessings(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessings"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBays(__regObsToDomainObj, __regObsToStateVar)), "_highBays"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt4IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt4IterableForAngular__ChangeDetection(): Array<string> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt4Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemColumn3RowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getGemColumn3RowGapForAngular__CachedResult: string = undefined;
    public getGemColumn3RowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemColumn3RowGapForAngular__CachedResult === undefined) {
            this.getGemColumn3RowGapForAngular__CachedResult = null;
            this.getGemColumn3RowGapForAngular__update();
        }
        return this.getGemColumn3RowGapForAngular__CachedResult;
    }

    public getGemColumn3RowGapForAngular__update(): void {
        
        Promise.resolve(this.getGemColumn3RowGapForAngular(
            this.createDomainObserverRegisterFunction('getGemColumn3RowGapForAngular__update' + this.computeHash([]), () => this.getGemColumn3RowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemColumn3RowGapForAngular__update' + this.computeHash([]), () => this.getGemColumn3RowGapForAngular__update())
        )).then(__v => this.getGemColumn3RowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemColumn3RowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemColumn3RowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsPanelTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSelectedMachine(__regObsToDomainObj, __regObsToStateVar), "_selectedMachine");
        return val_$;
    }

    private getDetailsPanelTitleForAngular__CachedResult: string = undefined;
    public getDetailsPanelTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsPanelTitleForAngular__CachedResult === undefined) {
            this.getDetailsPanelTitleForAngular__CachedResult = null;
            this.getDetailsPanelTitleForAngular__update();
        }
        return this.getDetailsPanelTitleForAngular__CachedResult;
    }

    public getDetailsPanelTitleForAngular__update(): void {
        
        Promise.resolve(this.getDetailsPanelTitleForAngular(
            this.createDomainObserverRegisterFunction('getDetailsPanelTitleForAngular__update' + this.computeHash([]), () => this.getDetailsPanelTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsPanelTitleForAngular__update' + this.computeHash([]), () => this.getDetailsPanelTitleForAngular__update())
        )).then(__v => this.getDetailsPanelTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsPanelTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsPanelTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsPanelWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "30rem";
        return val_$;
    }

    private getDetailsPanelWidthForAngular__CachedResult: string = undefined;
    public getDetailsPanelWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsPanelWidthForAngular__CachedResult === undefined) {
            this.getDetailsPanelWidthForAngular__CachedResult = null;
            this.getDetailsPanelWidthForAngular__update();
        }
        return this.getDetailsPanelWidthForAngular__CachedResult;
    }

    public getDetailsPanelWidthForAngular__update(): void {
        
        Promise.resolve(this.getDetailsPanelWidthForAngular(
            this.createDomainObserverRegisterFunction('getDetailsPanelWidthForAngular__update' + this.computeHash([]), () => this.getDetailsPanelWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsPanelWidthForAngular__update' + this.computeHash([]), () => this.getDetailsPanelWidthForAngular__update())
        )).then(__v => this.getDetailsPanelWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsPanelWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsPanelWidth(__regObsToDomainObj, __regObsToStateVar);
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
            let array = (await GemListUtil.toArraySync(await this.getLiveTwins((await GemListUtil.toArraySync((await this.getSortingLines()))), (await GemListUtil.toArraySync((await this.getVacuumGrippers()))), (await GemListUtil.toArraySync((await this.getConveyorBelts()))), (await GemListUtil.toArraySync((await this.getMultiProcessings()))), (await GemListUtil.toArraySync((await this.getHighBays()))))));
            for(let index = 0; index < array.length; index++) {
                let twin = array[index];
                {
                }
            }
        }
    }

    async initIt4Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getDetailLines(this.getSelectedMachine(), (await GemListUtil.toArraySync((await this.getSortingLines()))), (await GemListUtil.toArraySync((await this.getVacuumGrippers()))), (await GemListUtil.toArraySync((await this.getConveyorBelts()))), (await GemListUtil.toArraySync((await this.getMultiProcessings()))), (await GemListUtil.toArraySync((await this.getHighBays()))), (await GemListUtil.toArraySync((await this.getSimulatedTwins()))))));
            for(let index = 0; index < array.length; index++) {
                let line = array[index];
                {
                }
            }
        }
    }

    async initSelectedMachine() {
        if (!this._selectedMachineSetExternally){
            this.setSelectedMachine("");
        }
        await this.initIt1Iterable();
        await this.initIt4Iterable();
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
            this.setDetailsOpen(false);
        }
        await this.initSelectedMachine();
    }

    async initSimulatedTwins() {
        if (!this._simulatedTwinsSetExternally){
            this.setSimulatedTwinsInternal((await GemListUtil.toArraySync((await FtdtManager.getSimulatedTwinList()))));
        }
        await this.initDetailsOpen();
    }

    async initSimPackages() {
        if (!this._simPackagesSetExternally){
            this.setSimPackagesInternal((await GemListUtil.toArraySync((await FtdtManager.getSimPackageList()))));
        }
        await this.initSimulatedTwins();
    }

    async initActivitySamples() {
        if (!this._activitySamplesSetExternally){
            this.setActivitySamplesInternal((await GemListUtil.toArraySync((await FtdtManager.getActivitySampleList()))));
        }
        await this.initSimPackages();
    }

    async initHighBays() {
        if (!this._highBaysSetExternally){
            this.setHighBaysInternal((await GemListUtil.toArraySync((await FtdtManager.getHighBayTwinList()))));
        }
        await this.initActivitySamples();
    }

    async initMultiProcessings() {
        if (!this._multiProcessingsSetExternally){
            this.setMultiProcessingsInternal((await GemListUtil.toArraySync((await FtdtManager.getMultiProcessingTwinList()))));
        }
        await this.initHighBays();
    }

    async initConveyorBelts() {
        if (!this._conveyorBeltsSetExternally){
            this.setConveyorBeltsInternal((await GemListUtil.toArraySync((await FtdtManager.getConveyorBeltTwinList()))));
        }
        await this.initMultiProcessings();
    }

    async initVacuumGrippers() {
        if (!this._vacuumGrippersSetExternally){
            this.setVacuumGrippersInternal((await GemListUtil.toArraySync((await FtdtManager.getVacuumGripperTwinList()))));
        }
        await this.initConveyorBelts();
    }

    async initSortingLines() {
        if (!this._sortingLinesSetExternally){
            this.setSortingLinesInternal((await GemListUtil.toArraySync((await FtdtManager.getSortingLineTwinList()))));
        }
        await this.initVacuumGrippers();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await FtdtManager.addObserver(this);
        await CommandManager.executeCommand<any>(new SortingLineTwin_subscribeManagerEvents());
        await CommandManager.executeCommand<any>(new VacuumGripperTwin_subscribeManagerEvents());
        await CommandManager.executeCommand<any>(new ConveyorBeltTwin_subscribeManagerEvents());
        await CommandManager.executeCommand<any>(new MultiProcessingTwin_subscribeManagerEvents());
        await CommandManager.executeCommand<any>(new HighBayTwin_subscribeManagerEvents());
        await CommandManager.executeCommand<any>(new ActivitySample_subscribeManagerEvents());
        await CommandManager.executeCommand<any>(new SimPackage_subscribeManagerEvents());
        await CommandManager.executeCommand<any>(new SimulatedTwin_subscribeManagerEvents());
        await this.initSortingLines();
    }

    public async destroy() {
        await FtdtManager.removeObserver(this);
    }

    public async notifySortingLineTwinDeleted(gemId_$: number) {
        this.notifySortingLinesObservers();
    }

    public async notifyVacuumGripperTwinDeleted(gemId_$: number) {
        this.notifyVacuumGrippersObservers();
    }

    public async notifyConveyorBeltTwinDeleted(gemId_$: number) {
        this.notifyConveyorBeltsObservers();
    }

    public async notifyMultiProcessingTwinDeleted(gemId_$: number) {
        this.notifyMultiProcessingsObservers();
    }

    public async notifyHighBayTwinDeleted(gemId_$: number) {
        this.notifyHighBaysObservers();
    }

    public async notifyActivitySampleDeleted(gemId_$: number) {
        this.notifyActivitySamplesObservers();
    }

    public async notifySimPackageDeleted(gemId_$: number) {
        this.notifySimPackagesObservers();
    }

    public async notifySimulatedTwinDeleted(gemId_$: number) {
        this.notifySimulatedTwinsObservers();
    }

    public async notifySortingLineTwinAdded(val_$: SortingLineTwin) {
        this.notifySortingLinesObservers();
    }

    public async notifyVacuumGripperTwinAdded(val_$: VacuumGripperTwin) {
        this.notifyVacuumGrippersObservers();
    }

    public async notifyConveyorBeltTwinAdded(val_$: ConveyorBeltTwin) {
        this.notifyConveyorBeltsObservers();
    }

    public async notifyMultiProcessingTwinAdded(val_$: MultiProcessingTwin) {
        this.notifyMultiProcessingsObservers();
    }

    public async notifyHighBayTwinAdded(val_$: HighBayTwin) {
        this.notifyHighBaysObservers();
    }

    public async notifyActivitySampleAdded(val_$: ActivitySample) {
        this.notifyActivitySamplesObservers();
    }

    public async notifySimPackageAdded(val_$: SimPackage) {
        this.notifySimPackagesObservers();
    }

    public async notifySimulatedTwinAdded(val_$: SimulatedTwin) {
        this.notifySimulatedTwinsObservers();
    }
}
MonitoringTOP["__class"] = "gui.MonitoringTOP";
MonitoringTOP["__interfaces"] = ["ftdt.FtdtObserver"];




