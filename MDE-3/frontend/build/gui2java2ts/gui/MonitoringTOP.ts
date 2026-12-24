/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { ActivitySample } from 'ftdt/ActivitySample';
import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';
import { EmptyFtdtObserver } from 'ftdt/EmptyFtdtObserver';
import { FtdtManager } from 'ftdt/FtdtManager';
import { HighBayTwin } from 'ftdt/HighBayTwin';
import { MachineState } from 'ftdt/MachineState';
import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';
import { SimPackage } from 'ftdt/SimPackage';
import { SimulatedSample } from 'ftdt/SimulatedSample';
import { SimulatedTwin } from 'ftdt/SimulatedTwin';
import { SimulationService } from 'ftdt/SimulationService';
import { SortingLineTwin } from 'ftdt/SortingLineTwin';
import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';
import { ActivitySample_subscribeManagerEvents } from 'ftdt/commands/ActivitySample_subscribeManagerEvents';
import { ConveyorBeltTwin_subscribeManagerEvents } from 'ftdt/commands/ConveyorBeltTwin_subscribeManagerEvents';
import { HighBayTwin_subscribeManagerEvents } from 'ftdt/commands/HighBayTwin_subscribeManagerEvents';
import { MultiProcessingTwin_subscribeManagerEvents } from 'ftdt/commands/MultiProcessingTwin_subscribeManagerEvents';
import { SimPackage_subscribeManagerEvents } from 'ftdt/commands/SimPackage_subscribeManagerEvents';
import { SimulatedSample_subscribeManagerEvents } from 'ftdt/commands/SimulatedSample_subscribeManagerEvents';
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

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    /*private*/ _sortingLineTwins: Array<SortingLineTwin>;

    _sortingLineTwinsSetExternally: boolean;

    /*private*/ _vacuumGripperTwins: Array<VacuumGripperTwin>;

    _vacuumGripperTwinsSetExternally: boolean;

    /*private*/ _conveyorBeltTwins: Array<ConveyorBeltTwin>;

    _conveyorBeltTwinsSetExternally: boolean;

    /*private*/ _multiProcessingTwins: Array<MultiProcessingTwin>;

    _multiProcessingTwinsSetExternally: boolean;

    /*private*/ _highBayTwins: Array<HighBayTwin>;

    _highBayTwinsSetExternally: boolean;

    /*private*/ _activitySamples: Array<ActivitySample>;

    _activitySamplesSetExternally: boolean;

    /*private*/ _simPackages: Array<SimPackage>;

    _simPackagesSetExternally: boolean;

    /*private*/ _simulatedTwins: Array<SimulatedTwin>;

    _simulatedTwinsSetExternally: boolean;

    /*private*/ _simulatedSamples: Array<SimulatedSample>;

    _simulatedSamplesSetExternally: boolean;

    /*private*/ _detailsOpen: boolean;

    _detailsOpenSetExternally: boolean;

    /*private*/ _selectedMachine: string;

    _selectedMachineSetExternally: boolean;

    public constructor() {
        super();
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._sortingLineTwins === undefined) { this._sortingLineTwins = null; }
        this._sortingLineTwinsSetExternally = false;
        if (this._vacuumGripperTwins === undefined) { this._vacuumGripperTwins = null; }
        this._vacuumGripperTwinsSetExternally = false;
        if (this._conveyorBeltTwins === undefined) { this._conveyorBeltTwins = null; }
        this._conveyorBeltTwinsSetExternally = false;
        if (this._multiProcessingTwins === undefined) { this._multiProcessingTwins = null; }
        this._multiProcessingTwinsSetExternally = false;
        if (this._highBayTwins === undefined) { this._highBayTwins = null; }
        this._highBayTwinsSetExternally = false;
        if (this._activitySamples === undefined) { this._activitySamples = null; }
        this._activitySamplesSetExternally = false;
        if (this._simPackages === undefined) { this._simPackages = null; }
        this._simPackagesSetExternally = false;
        if (this._simulatedTwins === undefined) { this._simulatedTwins = null; }
        this._simulatedTwinsSetExternally = false;
        if (this._simulatedSamples === undefined) { this._simulatedSamples = null; }
        this._simulatedSamplesSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
        if (this._selectedMachine === undefined) { this._selectedMachine = null; }
        this._selectedMachineSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulationService", "gui.Monitoring" + this.uniqueIdentifier);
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

    public getSortingLineTwins(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SortingLineTwin> {
        return this._sortingLineTwins;
    }

    private getSortingLineTwinsForAngular__CachedResult: Array<SortingLineTwin> = undefined;
    public getSortingLineTwinsForAngular__ChangeDetection(): Array<SortingLineTwin> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineTwinsForAngular__CachedResult === undefined) {
            this.getSortingLineTwinsForAngular__CachedResult = null;
            this.getSortingLineTwinsForAngular__update();
        }
        return this.getSortingLineTwinsForAngular__CachedResult;
    }

    public getSortingLineTwinsForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineTwinsForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineTwinsForAngular__update' + this.computeHash([]), () => this.getSortingLineTwinsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineTwinsForAngular__update' + this.computeHash([]), () => this.getSortingLineTwinsForAngular__update())
        )).then(__v => this.getSortingLineTwinsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSortingLineTwinsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SortingLineTwin>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar)), "_sortingLineTwins"))));
    }

    public notifySortingLineTwinsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_sortingLineTwins", "gui.Monitoring" + this.uniqueIdentifier);
        this.getSortingLineTwinsForAngular__update();
    }

    public setSortingLineTwins(val: Array<SortingLineTwin>) {
        this._sortingLineTwinsSetExternally = true;
        this._sortingLineTwins = val;
        this.notifySortingLineTwinsObservers();
    }

    setSortingLineTwinsInternal(val: Array<SortingLineTwin>) {
        this._sortingLineTwins = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getVacuumGripperTwins(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<VacuumGripperTwin> {
        return this._vacuumGripperTwins;
    }

    private getVacuumGripperTwinsForAngular__CachedResult: Array<VacuumGripperTwin> = undefined;
    public getVacuumGripperTwinsForAngular__ChangeDetection(): Array<VacuumGripperTwin> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripperTwinsForAngular__CachedResult === undefined) {
            this.getVacuumGripperTwinsForAngular__CachedResult = null;
            this.getVacuumGripperTwinsForAngular__update();
        }
        return this.getVacuumGripperTwinsForAngular__CachedResult;
    }

    public getVacuumGripperTwinsForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripperTwinsForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripperTwinsForAngular__update' + this.computeHash([]), () => this.getVacuumGripperTwinsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripperTwinsForAngular__update' + this.computeHash([]), () => this.getVacuumGripperTwinsForAngular__update())
        )).then(__v => this.getVacuumGripperTwinsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getVacuumGripperTwinsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<VacuumGripperTwin>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGripperTwins"))));
    }

    public notifyVacuumGripperTwinsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripperTwins", "gui.Monitoring" + this.uniqueIdentifier);
        this.getVacuumGripperTwinsForAngular__update();
    }

    public setVacuumGripperTwins(val: Array<VacuumGripperTwin>) {
        this._vacuumGripperTwinsSetExternally = true;
        this._vacuumGripperTwins = val;
        this.notifyVacuumGripperTwinsObservers();
    }

    setVacuumGripperTwinsInternal(val: Array<VacuumGripperTwin>) {
        this._vacuumGripperTwins = val;
    }

    public getConveyorBeltTwins(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<ConveyorBeltTwin> {
        return this._conveyorBeltTwins;
    }

    private getConveyorBeltTwinsForAngular__CachedResult: Array<ConveyorBeltTwin> = undefined;
    public getConveyorBeltTwinsForAngular__ChangeDetection(): Array<ConveyorBeltTwin> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltTwinsForAngular__CachedResult === undefined) {
            this.getConveyorBeltTwinsForAngular__CachedResult = null;
            this.getConveyorBeltTwinsForAngular__update();
        }
        return this.getConveyorBeltTwinsForAngular__CachedResult;
    }

    public getConveyorBeltTwinsForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltTwinsForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltTwinsForAngular__update' + this.computeHash([]), () => this.getConveyorBeltTwinsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltTwinsForAngular__update' + this.computeHash([]), () => this.getConveyorBeltTwinsForAngular__update())
        )).then(__v => this.getConveyorBeltTwinsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getConveyorBeltTwinsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<ConveyorBeltTwin>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBeltTwins"))));
    }

    public notifyConveyorBeltTwinsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_conveyorBeltTwins", "gui.Monitoring" + this.uniqueIdentifier);
        this.getConveyorBeltTwinsForAngular__update();
    }

    public setConveyorBeltTwins(val: Array<ConveyorBeltTwin>) {
        this._conveyorBeltTwinsSetExternally = true;
        this._conveyorBeltTwins = val;
        this.notifyConveyorBeltTwinsObservers();
    }

    setConveyorBeltTwinsInternal(val: Array<ConveyorBeltTwin>) {
        this._conveyorBeltTwins = val;
    }

    public getMultiProcessingTwins(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<MultiProcessingTwin> {
        return this._multiProcessingTwins;
    }

    private getMultiProcessingTwinsForAngular__CachedResult: Array<MultiProcessingTwin> = undefined;
    public getMultiProcessingTwinsForAngular__ChangeDetection(): Array<MultiProcessingTwin> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingTwinsForAngular__CachedResult === undefined) {
            this.getMultiProcessingTwinsForAngular__CachedResult = null;
            this.getMultiProcessingTwinsForAngular__update();
        }
        return this.getMultiProcessingTwinsForAngular__CachedResult;
    }

    public getMultiProcessingTwinsForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingTwinsForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingTwinsForAngular__update' + this.computeHash([]), () => this.getMultiProcessingTwinsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingTwinsForAngular__update' + this.computeHash([]), () => this.getMultiProcessingTwinsForAngular__update())
        )).then(__v => this.getMultiProcessingTwinsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMultiProcessingTwinsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MultiProcessingTwin>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessingTwins"))));
    }

    public notifyMultiProcessingTwinsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_multiProcessingTwins", "gui.Monitoring" + this.uniqueIdentifier);
        this.getMultiProcessingTwinsForAngular__update();
    }

    public setMultiProcessingTwins(val: Array<MultiProcessingTwin>) {
        this._multiProcessingTwinsSetExternally = true;
        this._multiProcessingTwins = val;
        this.notifyMultiProcessingTwinsObservers();
    }

    setMultiProcessingTwinsInternal(val: Array<MultiProcessingTwin>) {
        this._multiProcessingTwins = val;
    }

    public getHighBayTwins(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<HighBayTwin> {
        return this._highBayTwins;
    }

    private getHighBayTwinsForAngular__CachedResult: Array<HighBayTwin> = undefined;
    public getHighBayTwinsForAngular__ChangeDetection(): Array<HighBayTwin> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayTwinsForAngular__CachedResult === undefined) {
            this.getHighBayTwinsForAngular__CachedResult = null;
            this.getHighBayTwinsForAngular__update();
        }
        return this.getHighBayTwinsForAngular__CachedResult;
    }

    public getHighBayTwinsForAngular__update(): void {
        
        Promise.resolve(this.getHighBayTwinsForAngular(
            this.createDomainObserverRegisterFunction('getHighBayTwinsForAngular__update' + this.computeHash([]), () => this.getHighBayTwinsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayTwinsForAngular__update' + this.computeHash([]), () => this.getHighBayTwinsForAngular__update())
        )).then(__v => this.getHighBayTwinsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getHighBayTwinsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<HighBayTwin>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar)), "_highBayTwins"))));
    }

    public notifyHighBayTwinsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_highBayTwins", "gui.Monitoring" + this.uniqueIdentifier);
        this.getHighBayTwinsForAngular__update();
    }

    public setHighBayTwins(val: Array<HighBayTwin>) {
        this._highBayTwinsSetExternally = true;
        this._highBayTwins = val;
        this.notifyHighBayTwinsObservers();
    }

    setHighBayTwinsInternal(val: Array<HighBayTwin>) {
        this._highBayTwins = val;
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

    public getSimulatedSamples(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimulatedSample> {
        return this._simulatedSamples;
    }

    private getSimulatedSamplesForAngular__CachedResult: Array<SimulatedSample> = undefined;
    public getSimulatedSamplesForAngular__ChangeDetection(): Array<SimulatedSample> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulatedSamplesForAngular__CachedResult === undefined) {
            this.getSimulatedSamplesForAngular__CachedResult = null;
            this.getSimulatedSamplesForAngular__update();
        }
        return this.getSimulatedSamplesForAngular__CachedResult;
    }

    public getSimulatedSamplesForAngular__update(): void {
        
        Promise.resolve(this.getSimulatedSamplesForAngular(
            this.createDomainObserverRegisterFunction('getSimulatedSamplesForAngular__update' + this.computeHash([]), () => this.getSimulatedSamplesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulatedSamplesForAngular__update' + this.computeHash([]), () => this.getSimulatedSamplesForAngular__update())
        )).then(__v => this.getSimulatedSamplesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSimulatedSamplesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulatedSample>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedSamples(__regObsToDomainObj, __regObsToStateVar)), "_simulatedSamples"))));
    }

    public notifySimulatedSamplesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simulatedSamples", "gui.Monitoring" + this.uniqueIdentifier);
        this.getSimulatedSamplesForAngular__update();
    }

    public setSimulatedSamples(val: Array<SimulatedSample>) {
        this._simulatedSamplesSetExternally = true;
        this._simulatedSamples = val;
        this.notifySimulatedSamplesObservers();
    }

    setSimulatedSamplesInternal(val: Array<SimulatedSample>) {
        this._simulatedSamples = val;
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

    public getGemText1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Monitoring";
        return val_$;
    }

    private getGemText1ValueForAngular__CachedResult: string = undefined;
    public getGemText1ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText1ValueForAngular__CachedResult === undefined) {
            this.getGemText1ValueForAngular__CachedResult = null;
            this.getGemText1ValueForAngular__update();
        }
        return this.getGemText1ValueForAngular__CachedResult;
    }

    public getGemText1ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText1ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText1ValueForAngular__update' + this.computeHash([]), () => this.getGemText1ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText1ValueForAngular__update' + this.computeHash([]), () => this.getGemText1ValueForAngular__update())
        )).then(__v => this.getGemText1ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText1ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText1Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSourceLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getSourceLabelValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getSourceLabel(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSourceLabelValueForAngular__CachedResult: string = undefined;
    public getSourceLabelValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSourceLabelValueForAngular__CachedResult === undefined) {
            this.getSourceLabelValueForAngular__CachedResult = null;
            this.getSourceLabelValueForAngular__update();
        }
        return this.getSourceLabelValueForAngular__CachedResult;
    }

    public getSourceLabelValueForAngular__update(): void {
        
        Promise.resolve(this.getSourceLabelValueForAngular(
            this.createDomainObserverRegisterFunction('getSourceLabelValueForAngular__update' + this.computeHash([]), () => this.getSourceLabelValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSourceLabelValueForAngular__update' + this.computeHash([]), () => this.getSourceLabelValueForAngular__update())
        )).then(__v => this.getSourceLabelValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSourceLabelValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSourceLabelValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSortingLine01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return null;
    }

    public async getVacuumGripper02State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return null;
    }

    public async getConveyorBelt01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return null;
    }

    public async getVacuumGripper01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return null;
    }

    public async getMultiProcessing01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return null;
    }

    public async getHighBay01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return null;
    }

    public async getSchematicPackages(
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
        const val_$: MachineState = await this.getSortingLine01State(__regObsToDomainObj, __regObsToStateVar);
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
        const val_$: MachineState = await this.getVacuumGripper02State(__regObsToDomainObj, __regObsToStateVar);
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
        const val_$: MachineState = await this.getConveyorBelt01State(__regObsToDomainObj, __regObsToStateVar);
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
        const val_$: MachineState = await this.getVacuumGripper01State(__regObsToDomainObj, __regObsToStateVar);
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
        const val_$: MachineState = await this.getMultiProcessing01State(__regObsToDomainObj, __regObsToStateVar);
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
        const val_$: MachineState = await this.getHighBay01State(__regObsToDomainObj, __regObsToStateVar);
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

    public async getSchematicSimPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        const val_$: Array<SimPackage> = (await GemListUtil.toArraySync(await this.getSchematicPackages(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSchematicSimPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getSchematicSimPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicSimPackagesForAngular__CachedResult === undefined) {
            this.getSchematicSimPackagesForAngular__CachedResult = null;
            this.getSchematicSimPackagesForAngular__update();
        }
        return this.getSchematicSimPackagesForAngular__CachedResult;
    }

    public getSchematicSimPackagesForAngular__update(): void {
        
        Promise.resolve(this.getSchematicSimPackagesForAngular(
            this.createDomainObserverRegisterFunction('getSchematicSimPackagesForAngular__update' + this.computeHash([]), () => this.getSchematicSimPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicSimPackagesForAngular__update' + this.computeHash([]), () => this.getSchematicSimPackagesForAngular__update())
        )).then(__v => this.getSchematicSimPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchematicSimPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSchematicSimPackages(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getMachineNames(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public openDetails(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public async getStateText(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getGemText4Value(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getStateText(machine, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText4ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText4ValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText4ValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getGemText4ValueForAngular__CachedResult.set([machine], null);
            this.getGemText4ValueForAngular__update(machine);
        }
        return this.getGemText4ValueForAngular__CachedResult.get([machine]);
    }

    public getGemText4ValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getGemText4ValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([machine]), () => this.getGemText4ValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([machine]), () => this.getGemText4ValueForAngular__update(machine))
        )).then(__v => this.getGemText4ValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getGemText4ValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getGemText4Value(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getSummaryText(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getGemText5Value(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getSummaryText(machine, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText5ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText5ValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText5ValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getGemText5ValueForAngular__CachedResult.set([machine], null);
            this.getGemText5ValueForAngular__update(machine);
        }
        return this.getGemText5ValueForAngular__CachedResult.get([machine]);
    }

    public getGemText5ValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getGemText5ValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getGemText5ValueForAngular__update' + this.computeHash([machine]), () => this.getGemText5ValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getGemText5ValueForAngular__update' + this.computeHash([machine]), () => this.getGemText5ValueForAngular__update(machine))
        )).then(__v => this.getGemText5ValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getGemText5ValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getGemText5Value(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getChartData(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        return null;
    }

    public async getActivityChartData(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        if (false){
            return null;
        }
        const val_$: TimeSeriesData = await this.getChartData(machine, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getActivityChartDataForAngular__CachedResult: ManyKeysMap<any, TimeSeriesData> = new ManyKeysMap()
    public getActivityChartDataForAngular__ChangeDetection(machine: string): TimeSeriesData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActivityChartDataForAngular__CachedResult.get([machine]) === undefined) {
            this.getActivityChartDataForAngular__CachedResult.set([machine], null);
            this.getActivityChartDataForAngular__update(machine);
        }
        return this.getActivityChartDataForAngular__CachedResult.get([machine]);
    }

    public getActivityChartDataForAngular__update(machine: string): void {
        
        Promise.resolve(this.getActivityChartDataForAngular(machine,
            this.createDomainObserverRegisterFunction('getActivityChartDataForAngular__update' + this.computeHash([machine]), () => this.getActivityChartDataForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getActivityChartDataForAngular__update' + this.computeHash([machine]), () => this.getActivityChartDataForAngular__update(machine))
        )).then(__v => this.getActivityChartDataForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getActivityChartDataForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        return await this.getActivityChartData(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getActivityChartViewPort(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "60p";
        return val_$;
    }

    private getActivityChartViewPortForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getActivityChartViewPortForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActivityChartViewPortForAngular__CachedResult.get([machine]) === undefined) {
            this.getActivityChartViewPortForAngular__CachedResult.set([machine], null);
            this.getActivityChartViewPortForAngular__update(machine);
        }
        return this.getActivityChartViewPortForAngular__CachedResult.get([machine]);
    }

    public getActivityChartViewPortForAngular__update(machine: string): void {
        
        Promise.resolve(this.getActivityChartViewPortForAngular(machine,
            this.createDomainObserverRegisterFunction('getActivityChartViewPortForAngular__update' + this.computeHash([machine]), () => this.getActivityChartViewPortForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getActivityChartViewPortForAngular__update' + this.computeHash([machine]), () => this.getActivityChartViewPortForAngular__update(machine))
        )).then(__v => this.getActivityChartViewPortForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getActivityChartViewPortForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActivityChartViewPort(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getActivityChartHideLiveDataToggle(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = true;
        return val_$;
    }

    private getActivityChartHideLiveDataToggleForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getActivityChartHideLiveDataToggleForAngular__ChangeDetection(machine: string): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActivityChartHideLiveDataToggleForAngular__CachedResult.get([machine]) === undefined) {
            this.getActivityChartHideLiveDataToggleForAngular__CachedResult.set([machine], null);
            this.getActivityChartHideLiveDataToggleForAngular__update(machine);
        }
        return this.getActivityChartHideLiveDataToggleForAngular__CachedResult.get([machine]);
    }

    public getActivityChartHideLiveDataToggleForAngular__update(machine: string): void {
        
        Promise.resolve(this.getActivityChartHideLiveDataToggleForAngular(machine,
            this.createDomainObserverRegisterFunction('getActivityChartHideLiveDataToggleForAngular__update' + this.computeHash([machine]), () => this.getActivityChartHideLiveDataToggleForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getActivityChartHideLiveDataToggleForAngular__update' + this.computeHash([machine]), () => this.getActivityChartHideLiveDataToggleForAngular__update(machine))
        )).then(__v => this.getActivityChartHideLiveDataToggleForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getActivityChartHideLiveDataToggleForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getActivityChartHideLiveDataToggle(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getActivityChartHeight(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "150px";
        return val_$;
    }

    private getActivityChartHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getActivityChartHeightForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActivityChartHeightForAngular__CachedResult.get([machine]) === undefined) {
            this.getActivityChartHeightForAngular__CachedResult.set([machine], null);
            this.getActivityChartHeightForAngular__update(machine);
        }
        return this.getActivityChartHeightForAngular__CachedResult.get([machine]);
    }

    public getActivityChartHeightForAngular__update(machine: string): void {
        
        Promise.resolve(this.getActivityChartHeightForAngular(machine,
            this.createDomainObserverRegisterFunction('getActivityChartHeightForAngular__update' + this.computeHash([machine]), () => this.getActivityChartHeightForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getActivityChartHeightForAngular__update' + this.computeHash([machine]), () => this.getActivityChartHeightForAngular__update(machine))
        )).then(__v => this.getActivityChartHeightForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getActivityChartHeightForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActivityChartHeight(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineCardTitle(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = machine;
        return val_$;
    }

    private getMachineCardTitleForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineCardTitleForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineCardTitleForAngular__CachedResult.get([machine]) === undefined) {
            this.getMachineCardTitleForAngular__CachedResult.set([machine], null);
            this.getMachineCardTitleForAngular__update(machine);
        }
        return this.getMachineCardTitleForAngular__CachedResult.get([machine]);
    }

    public getMachineCardTitleForAngular__update(machine: string): void {
        
        Promise.resolve(this.getMachineCardTitleForAngular(machine,
            this.createDomainObserverRegisterFunction('getMachineCardTitleForAngular__update' + this.computeHash([machine]), () => this.getMachineCardTitleForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getMachineCardTitleForAngular__update' + this.computeHash([machine]), () => this.getMachineCardTitleForAngular__update(machine))
        )).then(__v => this.getMachineCardTitleForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getMachineCardTitleForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineCardTitle(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public cardButtonLeftClick(event_$: void, machine: string) {
        if (this.openDetails(machine) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(machine));
        }
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getMachineNames(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt2IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt2IterableForAngular__ChangeDetection(): Array<string> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt2Iterable(__regObsToDomainObj, __regObsToStateVar)))));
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

    public async getDetailLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getGemText9Value(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = line;
        return val_$;
    }

    private getGemText9ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText9ValueForAngular__ChangeDetection(line: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText9ValueForAngular__CachedResult.get([line]) === undefined) {
            this.getGemText9ValueForAngular__CachedResult.set([line], null);
            this.getGemText9ValueForAngular__update(line);
        }
        return this.getGemText9ValueForAngular__CachedResult.get([line]);
    }

    public getGemText9ValueForAngular__update(line: string): void {
        
        Promise.resolve(this.getGemText9ValueForAngular(line,
            this.createDomainObserverRegisterFunction('getGemText9ValueForAngular__update' + this.computeHash([line]), () => this.getGemText9ValueForAngular__update(line)),
            this.createStateVarObserverRegisterFunction('getGemText9ValueForAngular__update' + this.computeHash([line]), () => this.getGemText9ValueForAngular__update(line))
        )).then(__v => this.getGemText9ValueForAngular__CachedResult.set([line], __v === undefined ? null : __v));
    }

    /*private*/ getGemText9ValueForAngular(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText9Value(line, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt8Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getDetailLines(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt8IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt8IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt8IterableForAngular__CachedResult === undefined) {
            this.getIt8IterableForAngular__CachedResult = null;
            this.getIt8IterableForAngular__update();
        }
        return this.getIt8IterableForAngular__CachedResult;
    }

    public getIt8IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt8IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt8IterableForAngular__update' + this.computeHash([]), () => this.getIt8IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt8IterableForAngular__update' + this.computeHash([]), () => this.getIt8IterableForAngular__update())
        )).then(__v => this.getIt8IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt8IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt8Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemCard6Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSelectedMachine(__regObsToDomainObj, __regObsToStateVar), "_selectedMachine");
        return val_$;
    }

    private getGemCard6TitleForAngular__CachedResult: string = undefined;
    public getGemCard6TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemCard6TitleForAngular__CachedResult === undefined) {
            this.getGemCard6TitleForAngular__CachedResult = null;
            this.getGemCard6TitleForAngular__update();
        }
        return this.getGemCard6TitleForAngular__CachedResult;
    }

    public getGemCard6TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemCard6TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemCard6TitleForAngular__update' + this.computeHash([]), () => this.getGemCard6TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemCard6TitleForAngular__update' + this.computeHash([]), () => this.getGemCard6TitleForAngular__update())
        )).then(__v => this.getGemCard6TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemCard6TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemCard6Title(__regObsToDomainObj, __regObsToStateVar);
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

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getMachineNames()));
            for(let index = 0; index < array.length; index++) {
                let machine = array[index];
                {
                }
            }
        }
    }

    async initIt8Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getDetailLines()));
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
        await this.initIt2Iterable();
        await this.initIt8Iterable();
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
            this.setDetailsOpen(false);
        }
        await this.initSelectedMachine();
    }

    async initSimulatedSamples() {
        if (!this._simulatedSamplesSetExternally){
            this.setSimulatedSamplesInternal((await GemListUtil.toArraySync((await FtdtManager.getSimulatedSampleList()))));
        }
        await this.initDetailsOpen();
    }

    async initSimulatedTwins() {
        if (!this._simulatedTwinsSetExternally){
            this.setSimulatedTwinsInternal((await GemListUtil.toArraySync((await FtdtManager.getSimulatedTwinList()))));
        }
        await this.initSimulatedSamples();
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

    async initHighBayTwins() {
        if (!this._highBayTwinsSetExternally){
            this.setHighBayTwinsInternal((await GemListUtil.toArraySync((await FtdtManager.getHighBayTwinList()))));
        }
        await this.initActivitySamples();
    }

    async initMultiProcessingTwins() {
        if (!this._multiProcessingTwinsSetExternally){
            this.setMultiProcessingTwinsInternal((await GemListUtil.toArraySync((await FtdtManager.getMultiProcessingTwinList()))));
        }
        await this.initHighBayTwins();
    }

    async initConveyorBeltTwins() {
        if (!this._conveyorBeltTwinsSetExternally){
            this.setConveyorBeltTwinsInternal((await GemListUtil.toArraySync((await FtdtManager.getConveyorBeltTwinList()))));
        }
        await this.initMultiProcessingTwins();
    }

    async initVacuumGripperTwins() {
        if (!this._vacuumGripperTwinsSetExternally){
            this.setVacuumGripperTwinsInternal((await GemListUtil.toArraySync((await FtdtManager.getVacuumGripperTwinList()))));
        }
        await this.initConveyorBeltTwins();
    }

    async initSortingLineTwins() {
        if (!this._sortingLineTwinsSetExternally){
            this.setSortingLineTwinsInternal((await GemListUtil.toArraySync((await FtdtManager.getSortingLineTwinList()))));
        }
        await this.initVacuumGripperTwins();
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initSortingLineTwins();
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
        await CommandManager.executeCommand<any>(new SimulatedSample_subscribeManagerEvents());
        await this.initSimulationService();
    }

    public async destroy() {
        await FtdtManager.removeObserver(this);
    }

    public async notifySortingLineTwinDeleted(gemId_$: number) {
        this.notifySortingLineTwinsObservers();
    }

    public async notifyVacuumGripperTwinDeleted(gemId_$: number) {
        this.notifyVacuumGripperTwinsObservers();
    }

    public async notifyConveyorBeltTwinDeleted(gemId_$: number) {
        this.notifyConveyorBeltTwinsObservers();
    }

    public async notifyMultiProcessingTwinDeleted(gemId_$: number) {
        this.notifyMultiProcessingTwinsObservers();
    }

    public async notifyHighBayTwinDeleted(gemId_$: number) {
        this.notifyHighBayTwinsObservers();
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

    public async notifySimulatedSampleDeleted(gemId_$: number) {
        this.notifySimulatedSamplesObservers();
    }

    public async notifySortingLineTwinAdded(val_$: SortingLineTwin) {
        this.notifySortingLineTwinsObservers();
    }

    public async notifyVacuumGripperTwinAdded(val_$: VacuumGripperTwin) {
        this.notifyVacuumGripperTwinsObservers();
    }

    public async notifyConveyorBeltTwinAdded(val_$: ConveyorBeltTwin) {
        this.notifyConveyorBeltTwinsObservers();
    }

    public async notifyMultiProcessingTwinAdded(val_$: MultiProcessingTwin) {
        this.notifyMultiProcessingTwinsObservers();
    }

    public async notifyHighBayTwinAdded(val_$: HighBayTwin) {
        this.notifyHighBayTwinsObservers();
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

    public async notifySimulatedSampleAdded(val_$: SimulatedSample) {
        this.notifySimulatedSamplesObservers();
    }
}
MonitoringTOP["__class"] = "gui.MonitoringTOP";
MonitoringTOP["__interfaces"] = ["ftdt.FtdtObserver"];




