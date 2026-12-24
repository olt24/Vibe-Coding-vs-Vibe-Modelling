/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { ActivitySample } from 'ftdt/ActivitySample';
import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';
import { EmptyFtdtObserver } from 'ftdt/EmptyFtdtObserver';
import { FtdtManager } from 'ftdt/FtdtManager';
import { HighBayTwin } from 'ftdt/HighBayTwin';
import { MachineState } from 'ftdt/MachineState';
import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';
import { SimPackage } from 'ftdt/SimPackage';
import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';
import { SimulatedTwin } from 'ftdt/SimulatedTwin';
import { SimulationService } from 'ftdt/SimulationService';
import { SortingLineTwin } from 'ftdt/SortingLineTwin';
import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';
import { ActivitySample_subscribeManagerEvents } from 'ftdt/commands/ActivitySample_subscribeManagerEvents';
import { ConveyorBeltTwin_subscribeManagerEvents } from 'ftdt/commands/ConveyorBeltTwin_subscribeManagerEvents';
import { HighBayTwin_subscribeManagerEvents } from 'ftdt/commands/HighBayTwin_subscribeManagerEvents';
import { MultiProcessingTwin_subscribeManagerEvents } from 'ftdt/commands/MultiProcessingTwin_subscribeManagerEvents';
import { SimPackage_subscribeManagerEvents } from 'ftdt/commands/SimPackage_subscribeManagerEvents';
import { SimulatedActivitySample_subscribeManagerEvents } from 'ftdt/commands/SimulatedActivitySample_subscribeManagerEvents';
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

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    /*private*/ _simPackages: Array<SimPackage>;

    _simPackagesSetExternally: boolean;

    /*private*/ _simulatedTwins: Array<SimulatedTwin>;

    _simulatedTwinsSetExternally: boolean;

    /*private*/ _simulatedSamples: Array<SimulatedActivitySample>;

    _simulatedSamplesSetExternally: boolean;

    /*private*/ _dialogOpen: boolean;

    _dialogOpenSetExternally: boolean;

    /*private*/ _selectedMachine: string;

    _selectedMachineSetExternally: boolean;

    public constructor() {
        super();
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
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._simPackages === undefined) { this._simPackages = null; }
        this._simPackagesSetExternally = false;
        if (this._simulatedTwins === undefined) { this._simulatedTwins = null; }
        this._simulatedTwinsSetExternally = false;
        if (this._simulatedSamples === undefined) { this._simulatedSamples = null; }
        this._simulatedSamplesSetExternally = false;
        if (this._dialogOpen === undefined) { this._dialogOpen = null; }
        this._dialogOpenSetExternally = false;
        if (this._selectedMachine === undefined) { this._selectedMachine = null; }
        this._selectedMachineSetExternally = false;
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimulatedActivitySample> {
        return this._simulatedSamples;
    }

    private getSimulatedSamplesForAngular__CachedResult: Array<SimulatedActivitySample> = undefined;
    public getSimulatedSamplesForAngular__ChangeDetection(): Array<SimulatedActivitySample> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulatedActivitySample>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedSamples(__regObsToDomainObj, __regObsToStateVar)), "_simulatedSamples"))));
    }

    public notifySimulatedSamplesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simulatedSamples", "gui.Monitoring" + this.uniqueIdentifier);
        this.getSimulatedSamplesForAngular__update();
    }

    public setSimulatedSamples(val: Array<SimulatedActivitySample>) {
        this._simulatedSamplesSetExternally = true;
        this._simulatedSamples = val;
        this.notifySimulatedSamplesObservers();
    }

    setSimulatedSamplesInternal(val: Array<SimulatedActivitySample>) {
        this._simulatedSamples = val;
    }

    public isDialogOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._dialogOpen;
    }

    private isDialogOpenForAngular__CachedResult: boolean = undefined;
    public isDialogOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isDialogOpenForAngular__CachedResult === undefined) {
            this.isDialogOpenForAngular__CachedResult = null;
            this.isDialogOpenForAngular__update();
        }
        return this.isDialogOpenForAngular__CachedResult;
    }

    public isDialogOpenForAngular__update(): void {
        
        Promise.resolve(this.isDialogOpenForAngular(
            this.createDomainObserverRegisterFunction('isDialogOpenForAngular__update' + this.computeHash([]), () => this.isDialogOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isDialogOpenForAngular__update' + this.computeHash([]), () => this.isDialogOpenForAngular__update())
        )).then(__v => this.isDialogOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isDialogOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isDialogOpen(__regObsToDomainObj, __regObsToStateVar), "_dialogOpen");
    }

    public notifyDialogOpenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_dialogOpen", "gui.Monitoring" + this.uniqueIdentifier);
        this.isDialogOpenForAngular__update();
    }

    public setDialogOpen(val: boolean) {
        this._dialogOpenSetExternally = true;
        this._dialogOpen = val;
        this.notifyDialogOpenObservers();
    }

    setDialogOpenInternal(val: boolean) {
        this._dialogOpen = val;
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

    public getGemText2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Production line monitoring";
        return val_$;
    }

    private getGemText2ValueForAngular__CachedResult: string = undefined;
    public getGemText2ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText2ValueForAngular__CachedResult === undefined) {
            this.getGemText2ValueForAngular__CachedResult = null;
            this.getGemText2ValueForAngular__update();
        }
        return this.getGemText2ValueForAngular__CachedResult;
    }

    public getGemText2ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText2ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText2ValueForAngular__update' + this.computeHash([]), () => this.getGemText2ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText2ValueForAngular__update' + this.computeHash([]), () => this.getGemText2ValueForAngular__update())
        )).then(__v => this.getGemText2ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText2ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText2Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public sourceInfo(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getSourceLabelValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.sourceInfo(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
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

    public async sortingLine01Shown(val_$_$0: Array<SortingLineTwin>, val_$_$1: Array<VacuumGripperTwin>, val_$_$2: Array<ConveyorBeltTwin>, val_$_$3: Array<MultiProcessingTwin>, val_$_$4: Array<HighBayTwin>, val_$_$5: Array<SimulatedTwin>, val_$_$6: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(val_$_$6);
        return null;
    }

    public async vacuumGripper02Shown(val_$_$0: Array<SortingLineTwin>, val_$_$1: Array<VacuumGripperTwin>, val_$_$2: Array<ConveyorBeltTwin>, val_$_$3: Array<MultiProcessingTwin>, val_$_$4: Array<HighBayTwin>, val_$_$5: Array<SimulatedTwin>, val_$_$6: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(val_$_$6);
        return null;
    }

    public async conveyorBelt01Shown(val_$_$0: Array<SortingLineTwin>, val_$_$1: Array<VacuumGripperTwin>, val_$_$2: Array<ConveyorBeltTwin>, val_$_$3: Array<MultiProcessingTwin>, val_$_$4: Array<HighBayTwin>, val_$_$5: Array<SimulatedTwin>, val_$_$6: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(val_$_$6);
        return null;
    }

    public async vacuumGripper01Shown(val_$_$0: Array<SortingLineTwin>, val_$_$1: Array<VacuumGripperTwin>, val_$_$2: Array<ConveyorBeltTwin>, val_$_$3: Array<MultiProcessingTwin>, val_$_$4: Array<HighBayTwin>, val_$_$5: Array<SimulatedTwin>, val_$_$6: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(val_$_$6);
        return null;
    }

    public async multiProcessing01Shown(val_$_$0: Array<SortingLineTwin>, val_$_$1: Array<VacuumGripperTwin>, val_$_$2: Array<ConveyorBeltTwin>, val_$_$3: Array<MultiProcessingTwin>, val_$_$4: Array<HighBayTwin>, val_$_$5: Array<SimulatedTwin>, val_$_$6: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(val_$_$6);
        return null;
    }

    public async highBay01Shown(val_$_$0: Array<SortingLineTwin>, val_$_$1: Array<VacuumGripperTwin>, val_$_$2: Array<ConveyorBeltTwin>, val_$_$3: Array<MultiProcessingTwin>, val_$_$4: Array<HighBayTwin>, val_$_$5: Array<SimulatedTwin>, val_$_$6: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        __regObsToDomainObj(val_$_$6);
        return null;
    }

    public isRunActiveFlag(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getLineSchematicSortingLine01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        if (false){
            return null;
        }
        const val_$: MachineState = await this.sortingLine01Shown((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar)), "_sortingLineTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGripperTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBeltTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessingTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar)), "_highBayTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLineSchematicSortingLine01ForAngular__CachedResult: MachineState = undefined;
    public getLineSchematicSortingLine01ForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineSchematicSortingLine01ForAngular__CachedResult === undefined) {
            this.getLineSchematicSortingLine01ForAngular__CachedResult = null;
            this.getLineSchematicSortingLine01ForAngular__update();
        }
        return this.getLineSchematicSortingLine01ForAngular__CachedResult;
    }

    public getLineSchematicSortingLine01ForAngular__update(): void {
        
        Promise.resolve(this.getLineSchematicSortingLine01ForAngular(
            this.createDomainObserverRegisterFunction('getLineSchematicSortingLine01ForAngular__update' + this.computeHash([]), () => this.getLineSchematicSortingLine01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineSchematicSortingLine01ForAngular__update' + this.computeHash([]), () => this.getLineSchematicSortingLine01ForAngular__update())
        )).then(__v => this.getLineSchematicSortingLine01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineSchematicSortingLine01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getLineSchematicSortingLine01(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getLineSchematicVacuumGripper02(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        if (false){
            return null;
        }
        const val_$: MachineState = await this.vacuumGripper02Shown((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar)), "_sortingLineTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGripperTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBeltTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessingTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar)), "_highBayTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLineSchematicVacuumGripper02ForAngular__CachedResult: MachineState = undefined;
    public getLineSchematicVacuumGripper02ForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineSchematicVacuumGripper02ForAngular__CachedResult === undefined) {
            this.getLineSchematicVacuumGripper02ForAngular__CachedResult = null;
            this.getLineSchematicVacuumGripper02ForAngular__update();
        }
        return this.getLineSchematicVacuumGripper02ForAngular__CachedResult;
    }

    public getLineSchematicVacuumGripper02ForAngular__update(): void {
        
        Promise.resolve(this.getLineSchematicVacuumGripper02ForAngular(
            this.createDomainObserverRegisterFunction('getLineSchematicVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.getLineSchematicVacuumGripper02ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineSchematicVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.getLineSchematicVacuumGripper02ForAngular__update())
        )).then(__v => this.getLineSchematicVacuumGripper02ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineSchematicVacuumGripper02ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getLineSchematicVacuumGripper02(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getLineSchematicConveyorBelt01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        if (false){
            return null;
        }
        const val_$: MachineState = await this.conveyorBelt01Shown((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar)), "_sortingLineTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGripperTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBeltTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessingTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar)), "_highBayTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLineSchematicConveyorBelt01ForAngular__CachedResult: MachineState = undefined;
    public getLineSchematicConveyorBelt01ForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineSchematicConveyorBelt01ForAngular__CachedResult === undefined) {
            this.getLineSchematicConveyorBelt01ForAngular__CachedResult = null;
            this.getLineSchematicConveyorBelt01ForAngular__update();
        }
        return this.getLineSchematicConveyorBelt01ForAngular__CachedResult;
    }

    public getLineSchematicConveyorBelt01ForAngular__update(): void {
        
        Promise.resolve(this.getLineSchematicConveyorBelt01ForAngular(
            this.createDomainObserverRegisterFunction('getLineSchematicConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.getLineSchematicConveyorBelt01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineSchematicConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.getLineSchematicConveyorBelt01ForAngular__update())
        )).then(__v => this.getLineSchematicConveyorBelt01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineSchematicConveyorBelt01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getLineSchematicConveyorBelt01(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getLineSchematicVacuumGripper01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        if (false){
            return null;
        }
        const val_$: MachineState = await this.vacuumGripper01Shown((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar)), "_sortingLineTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGripperTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBeltTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessingTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar)), "_highBayTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLineSchematicVacuumGripper01ForAngular__CachedResult: MachineState = undefined;
    public getLineSchematicVacuumGripper01ForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineSchematicVacuumGripper01ForAngular__CachedResult === undefined) {
            this.getLineSchematicVacuumGripper01ForAngular__CachedResult = null;
            this.getLineSchematicVacuumGripper01ForAngular__update();
        }
        return this.getLineSchematicVacuumGripper01ForAngular__CachedResult;
    }

    public getLineSchematicVacuumGripper01ForAngular__update(): void {
        
        Promise.resolve(this.getLineSchematicVacuumGripper01ForAngular(
            this.createDomainObserverRegisterFunction('getLineSchematicVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.getLineSchematicVacuumGripper01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineSchematicVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.getLineSchematicVacuumGripper01ForAngular__update())
        )).then(__v => this.getLineSchematicVacuumGripper01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineSchematicVacuumGripper01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getLineSchematicVacuumGripper01(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getLineSchematicMultiProcessing01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        if (false){
            return null;
        }
        const val_$: MachineState = await this.multiProcessing01Shown((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar)), "_sortingLineTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGripperTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBeltTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessingTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar)), "_highBayTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLineSchematicMultiProcessing01ForAngular__CachedResult: MachineState = undefined;
    public getLineSchematicMultiProcessing01ForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineSchematicMultiProcessing01ForAngular__CachedResult === undefined) {
            this.getLineSchematicMultiProcessing01ForAngular__CachedResult = null;
            this.getLineSchematicMultiProcessing01ForAngular__update();
        }
        return this.getLineSchematicMultiProcessing01ForAngular__CachedResult;
    }

    public getLineSchematicMultiProcessing01ForAngular__update(): void {
        
        Promise.resolve(this.getLineSchematicMultiProcessing01ForAngular(
            this.createDomainObserverRegisterFunction('getLineSchematicMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.getLineSchematicMultiProcessing01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineSchematicMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.getLineSchematicMultiProcessing01ForAngular__update())
        )).then(__v => this.getLineSchematicMultiProcessing01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineSchematicMultiProcessing01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getLineSchematicMultiProcessing01(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getLineSchematicHighBay01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        if (false){
            return null;
        }
        const val_$: MachineState = await this.highBay01Shown((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar)), "_sortingLineTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGripperTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBeltTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessingTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar)), "_highBayTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLineSchematicHighBay01ForAngular__CachedResult: MachineState = undefined;
    public getLineSchematicHighBay01ForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineSchematicHighBay01ForAngular__CachedResult === undefined) {
            this.getLineSchematicHighBay01ForAngular__CachedResult = null;
            this.getLineSchematicHighBay01ForAngular__update();
        }
        return this.getLineSchematicHighBay01ForAngular__CachedResult;
    }

    public getLineSchematicHighBay01ForAngular__update(): void {
        
        Promise.resolve(this.getLineSchematicHighBay01ForAngular(
            this.createDomainObserverRegisterFunction('getLineSchematicHighBay01ForAngular__update' + this.computeHash([]), () => this.getLineSchematicHighBay01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineSchematicHighBay01ForAngular__update' + this.computeHash([]), () => this.getLineSchematicHighBay01ForAngular__update())
        )).then(__v => this.getLineSchematicHighBay01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineSchematicHighBay01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineState> {
        return await this.getLineSchematicHighBay01(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getLineSchematicSimPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        const val_$: Array<SimPackage> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar), "_simPackages")));
        return val_$;
    }

    private getLineSchematicSimPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getLineSchematicSimPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineSchematicSimPackagesForAngular__CachedResult === undefined) {
            this.getLineSchematicSimPackagesForAngular__CachedResult = null;
            this.getLineSchematicSimPackagesForAngular__update();
        }
        return this.getLineSchematicSimPackagesForAngular__CachedResult;
    }

    public getLineSchematicSimPackagesForAngular__update(): void {
        
        Promise.resolve(this.getLineSchematicSimPackagesForAngular(
            this.createDomainObserverRegisterFunction('getLineSchematicSimPackagesForAngular__update' + this.computeHash([]), () => this.getLineSchematicSimPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineSchematicSimPackagesForAngular__update' + this.computeHash([]), () => this.getLineSchematicSimPackagesForAngular__update())
        )).then(__v => this.getLineSchematicSimPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineSchematicSimPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getLineSchematicSimPackages(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLineSchematicRunActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = this.isRunActiveFlag(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLineSchematicRunActiveForAngular__CachedResult: boolean = undefined;
    public getLineSchematicRunActiveForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineSchematicRunActiveForAngular__CachedResult === undefined) {
            this.getLineSchematicRunActiveForAngular__CachedResult = null;
            this.getLineSchematicRunActiveForAngular__update();
        }
        return this.getLineSchematicRunActiveForAngular__CachedResult;
    }

    public getLineSchematicRunActiveForAngular__update(): void {
        
        Promise.resolve(this.getLineSchematicRunActiveForAngular(
            this.createDomainObserverRegisterFunction('getLineSchematicRunActiveForAngular__update' + this.computeHash([]), () => this.getLineSchematicRunActiveForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineSchematicRunActiveForAngular__update' + this.computeHash([]), () => this.getLineSchematicRunActiveForAngular__update())
        )).then(__v => this.getLineSchematicRunActiveForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineSchematicRunActiveForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getLineSchematicRunActive(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineNames(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getCardNameValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = machine;
        return val_$;
    }

    private getCardNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCardNameValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardNameValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getCardNameValueForAngular__CachedResult.set([machine], null);
            this.getCardNameValueForAngular__update(machine);
        }
        return this.getCardNameValueForAngular__CachedResult.get([machine]);
    }

    public getCardNameValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getCardNameValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCardNameValueForAngular__update' + this.computeHash([machine]), () => this.getCardNameValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCardNameValueForAngular__update' + this.computeHash([machine]), () => this.getCardNameValueForAngular__update(machine))
        )).then(__v => this.getCardNameValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getCardNameValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardNameValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public openDetails(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getDetailsButtonLabel(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Details";
        return val_$;
    }

    private getDetailsButtonLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailsButtonLabelForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsButtonLabelForAngular__CachedResult.get([machine]) === undefined) {
            this.getDetailsButtonLabelForAngular__CachedResult.set([machine], null);
            this.getDetailsButtonLabelForAngular__update(machine);
        }
        return this.getDetailsButtonLabelForAngular__CachedResult.get([machine]);
    }

    public getDetailsButtonLabelForAngular__update(machine: string): void {
        
        Promise.resolve(this.getDetailsButtonLabelForAngular(machine,
            this.createDomainObserverRegisterFunction('getDetailsButtonLabelForAngular__update' + this.computeHash([machine]), () => this.getDetailsButtonLabelForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getDetailsButtonLabelForAngular__update' + this.computeHash([machine]), () => this.getDetailsButtonLabelForAngular__update(machine))
        )).then(__v => this.getDetailsButtonLabelForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getDetailsButtonLabelForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsButtonLabel(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public detailsButtonLeftClick(event_$: void, machine: string) {
        if (this.openDetails(machine) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(machine));
        }
    }

    public async cardStateInfo(val_$_$0: string, val_$_$1: Array<SortingLineTwin>, val_$_$2: Array<VacuumGripperTwin>, val_$_$3: Array<ConveyorBeltTwin>, val_$_$4: Array<MultiProcessingTwin>, val_$_$5: Array<HighBayTwin>, val_$_$6: Array<SimulatedTwin>, val_$_$7: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$7);
        return null;
    }

    public async getCardStateValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.cardStateInfo(machine, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar)), "_sortingLineTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGripperTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBeltTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessingTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar)), "_highBayTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCardStateValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCardStateValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardStateValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getCardStateValueForAngular__CachedResult.set([machine], null);
            this.getCardStateValueForAngular__update(machine);
        }
        return this.getCardStateValueForAngular__CachedResult.get([machine]);
    }

    public getCardStateValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getCardStateValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCardStateValueForAngular__update' + this.computeHash([machine]), () => this.getCardStateValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCardStateValueForAngular__update' + this.computeHash([machine]), () => this.getCardStateValueForAngular__update(machine))
        )).then(__v => this.getCardStateValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getCardStateValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCardStateValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async cardSummaryInfo(val_$_$0: string, val_$_$1: Array<SortingLineTwin>, val_$_$2: Array<VacuumGripperTwin>, val_$_$3: Array<ConveyorBeltTwin>, val_$_$4: Array<MultiProcessingTwin>, val_$_$5: Array<HighBayTwin>, val_$_$6: Array<SimulatedTwin>, val_$_$7: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$7);
        return null;
    }

    public async getCardSummaryValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.cardSummaryInfo(machine, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar)), "_sortingLineTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGripperTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBeltTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessingTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar)), "_highBayTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCardSummaryValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCardSummaryValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardSummaryValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getCardSummaryValueForAngular__CachedResult.set([machine], null);
            this.getCardSummaryValueForAngular__update(machine);
        }
        return this.getCardSummaryValueForAngular__CachedResult.get([machine]);
    }

    public getCardSummaryValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getCardSummaryValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCardSummaryValueForAngular__update' + this.computeHash([machine]), () => this.getCardSummaryValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCardSummaryValueForAngular__update' + this.computeHash([machine]), () => this.getCardSummaryValueForAngular__update(machine))
        )).then(__v => this.getCardSummaryValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getCardSummaryValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCardSummaryValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async chartInfo(val_$_$0: string, val_$_$1: Array<ActivitySample>, val_$_$2: Array<SimulatedActivitySample>, val_$_$3: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        __regObsToDomainObj(val_$_$3);
        return null;
    }

    public getCardChartViewPort(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "60p";
        return val_$;
    }

    private getCardChartViewPortForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCardChartViewPortForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardChartViewPortForAngular__CachedResult.get([machine]) === undefined) {
            this.getCardChartViewPortForAngular__CachedResult.set([machine], null);
            this.getCardChartViewPortForAngular__update(machine);
        }
        return this.getCardChartViewPortForAngular__CachedResult.get([machine]);
    }

    public getCardChartViewPortForAngular__update(machine: string): void {
        
        Promise.resolve(this.getCardChartViewPortForAngular(machine,
            this.createDomainObserverRegisterFunction('getCardChartViewPortForAngular__update' + this.computeHash([machine]), () => this.getCardChartViewPortForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCardChartViewPortForAngular__update' + this.computeHash([machine]), () => this.getCardChartViewPortForAngular__update(machine))
        )).then(__v => this.getCardChartViewPortForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getCardChartViewPortForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardChartViewPort(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getCardChartHideLiveDataToggle(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = true;
        return val_$;
    }

    private getCardChartHideLiveDataToggleForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getCardChartHideLiveDataToggleForAngular__ChangeDetection(machine: string): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardChartHideLiveDataToggleForAngular__CachedResult.get([machine]) === undefined) {
            this.getCardChartHideLiveDataToggleForAngular__CachedResult.set([machine], null);
            this.getCardChartHideLiveDataToggleForAngular__update(machine);
        }
        return this.getCardChartHideLiveDataToggleForAngular__CachedResult.get([machine]);
    }

    public getCardChartHideLiveDataToggleForAngular__update(machine: string): void {
        
        Promise.resolve(this.getCardChartHideLiveDataToggleForAngular(machine,
            this.createDomainObserverRegisterFunction('getCardChartHideLiveDataToggleForAngular__update' + this.computeHash([machine]), () => this.getCardChartHideLiveDataToggleForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCardChartHideLiveDataToggleForAngular__update' + this.computeHash([machine]), () => this.getCardChartHideLiveDataToggleForAngular__update(machine))
        )).then(__v => this.getCardChartHideLiveDataToggleForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getCardChartHideLiveDataToggleForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getCardChartHideLiveDataToggle(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getCardChartHeight(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "120px";
        return val_$;
    }

    private getCardChartHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCardChartHeightForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardChartHeightForAngular__CachedResult.get([machine]) === undefined) {
            this.getCardChartHeightForAngular__CachedResult.set([machine], null);
            this.getCardChartHeightForAngular__update(machine);
        }
        return this.getCardChartHeightForAngular__CachedResult.get([machine]);
    }

    public getCardChartHeightForAngular__update(machine: string): void {
        
        Promise.resolve(this.getCardChartHeightForAngular(machine,
            this.createDomainObserverRegisterFunction('getCardChartHeightForAngular__update' + this.computeHash([machine]), () => this.getCardChartHeightForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCardChartHeightForAngular__update' + this.computeHash([machine]), () => this.getCardChartHeightForAngular__update(machine))
        )).then(__v => this.getCardChartHeightForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getCardChartHeightForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardChartHeight(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getCardChartData(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        if (false){
            return null;
        }
        const val_$: TimeSeriesData = await this.chartInfo(machine, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getActivitySamples(__regObsToDomainObj, __regObsToStateVar)), "_activitySamples"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedSamples(__regObsToDomainObj, __regObsToStateVar)), "_simulatedSamples"))), __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCardChartDataForAngular__CachedResult: ManyKeysMap<any, TimeSeriesData> = new ManyKeysMap()
    public getCardChartDataForAngular__ChangeDetection(machine: string): TimeSeriesData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardChartDataForAngular__CachedResult.get([machine]) === undefined) {
            this.getCardChartDataForAngular__CachedResult.set([machine], null);
            this.getCardChartDataForAngular__update(machine);
        }
        return this.getCardChartDataForAngular__CachedResult.get([machine]);
    }

    public getCardChartDataForAngular__update(machine: string): void {
        
        Promise.resolve(this.getCardChartDataForAngular(machine,
            this.createDomainObserverRegisterFunction('getCardChartDataForAngular__update' + this.computeHash([machine]), () => this.getCardChartDataForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCardChartDataForAngular__update' + this.computeHash([machine]), () => this.getCardChartDataForAngular__update(machine))
        )).then(__v => this.getCardChartDataForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getCardChartDataForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        return await this.getCardChartData(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineCardWidth(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "40ch";
        return val_$;
    }

    private getMachineCardWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineCardWidthForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineCardWidthForAngular__CachedResult.get([machine]) === undefined) {
            this.getMachineCardWidthForAngular__CachedResult.set([machine], null);
            this.getMachineCardWidthForAngular__update(machine);
        }
        return this.getMachineCardWidthForAngular__CachedResult.get([machine]);
    }

    public getMachineCardWidthForAngular__update(machine: string): void {
        
        Promise.resolve(this.getMachineCardWidthForAngular(machine,
            this.createDomainObserverRegisterFunction('getMachineCardWidthForAngular__update' + this.computeHash([machine]), () => this.getMachineCardWidthForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getMachineCardWidthForAngular__update' + this.computeHash([machine]), () => this.getMachineCardWidthForAngular__update(machine))
        )).then(__v => this.getMachineCardWidthForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getMachineCardWidthForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineCardWidth(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getMachineNames(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt3IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt3IterableForAngular__ChangeDetection(): Array<string> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt3Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDialogTitle(val_$_$0: string, val_$_$1: Array<SortingLineTwin>, val_$_$2: Array<VacuumGripperTwin>, val_$_$3: Array<ConveyorBeltTwin>, val_$_$4: Array<MultiProcessingTwin>, val_$_$5: Array<HighBayTwin>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public async detailRowsInfo(val_$_$0: string, val_$_$1: Array<SortingLineTwin>, val_$_$2: Array<VacuumGripperTwin>, val_$_$3: Array<ConveyorBeltTwin>, val_$_$4: Array<MultiProcessingTwin>, val_$_$5: Array<HighBayTwin>, val_$_$6: Array<SimulatedTwin>, val_$_$7: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(val_$_$7);
        return null;
    }

    public getGemText9Value(row: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = row;
        return val_$;
    }

    private getGemText9ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText9ValueForAngular__ChangeDetection(row: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText9ValueForAngular__CachedResult.get([row]) === undefined) {
            this.getGemText9ValueForAngular__CachedResult.set([row], null);
            this.getGemText9ValueForAngular__update(row);
        }
        return this.getGemText9ValueForAngular__CachedResult.get([row]);
    }

    public getGemText9ValueForAngular__update(row: string): void {
        
        Promise.resolve(this.getGemText9ValueForAngular(row,
            this.createDomainObserverRegisterFunction('getGemText9ValueForAngular__update' + this.computeHash([row]), () => this.getGemText9ValueForAngular__update(row)),
            this.createStateVarObserverRegisterFunction('getGemText9ValueForAngular__update' + this.computeHash([row]), () => this.getGemText9ValueForAngular__update(row))
        )).then(__v => this.getGemText9ValueForAngular__CachedResult.set([row], __v === undefined ? null : __v));
    }

    /*private*/ getGemText9ValueForAngular(row: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText9Value(row, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt8Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.detailRowsInfo(__regObsToStateVar(this.getSelectedMachine(__regObsToDomainObj, __regObsToStateVar), "_selectedMachine"), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar)), "_sortingLineTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGripperTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBeltTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessingTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar)), "_highBayTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulatedTwins(__regObsToDomainObj, __regObsToStateVar)), "_simulatedTwins"))), __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar)));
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

    public getGemCard6Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "50ch";
        return val_$;
    }

    private getGemCard6WidthForAngular__CachedResult: string = undefined;
    public getGemCard6WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemCard6WidthForAngular__CachedResult === undefined) {
            this.getGemCard6WidthForAngular__CachedResult = null;
            this.getGemCard6WidthForAngular__update();
        }
        return this.getGemCard6WidthForAngular__CachedResult;
    }

    public getGemCard6WidthForAngular__update(): void {
        
        Promise.resolve(this.getGemCard6WidthForAngular(
            this.createDomainObserverRegisterFunction('getGemCard6WidthForAngular__update' + this.computeHash([]), () => this.getGemCard6WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemCard6WidthForAngular__update' + this.computeHash([]), () => this.getGemCard6WidthForAngular__update())
        )).then(__v => this.getGemCard6WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemCard6WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemCard6Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemCard6Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = this.getDialogTitle(__regObsToStateVar(this.getSelectedMachine(__regObsToDomainObj, __regObsToStateVar), "_selectedMachine"), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSortingLineTwins(__regObsToDomainObj, __regObsToStateVar)), "_sortingLineTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getVacuumGripperTwins(__regObsToDomainObj, __regObsToStateVar)), "_vacuumGripperTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getConveyorBeltTwins(__regObsToDomainObj, __regObsToStateVar)), "_conveyorBeltTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getMultiProcessingTwins(__regObsToDomainObj, __regObsToStateVar)), "_multiProcessingTwins"))), (await GemListUtil.toArraySync(__regObsToStateVar((await this.getHighBayTwins(__regObsToDomainObj, __regObsToStateVar)), "_highBayTwins"))), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getGemCard6TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getGemCard6Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailDialogIsOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isDialogOpen(__regObsToDomainObj, __regObsToStateVar), "_dialogOpen");
        return val_$;
    }

    private getDetailDialogIsOpenForAngular__CachedResult: boolean = undefined;
    public getDetailDialogIsOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailDialogIsOpenForAngular__CachedResult === undefined) {
            this.getDetailDialogIsOpenForAngular__CachedResult = null;
            this.getDetailDialogIsOpenForAngular__update();
        }
        return this.getDetailDialogIsOpenForAngular__CachedResult;
    }

    public getDetailDialogIsOpenForAngular__update(): void {
        
        Promise.resolve(this.getDetailDialogIsOpenForAngular(
            this.createDomainObserverRegisterFunction('getDetailDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getDetailDialogIsOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getDetailDialogIsOpenForAngular__update())
        )).then(__v => this.getDetailDialogIsOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailDialogIsOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getDetailDialogIsOpen(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDetailDialogIsOpen(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setDetailDialogIsOpen(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertDetailDialogIsOpen(conv_val_$);
        this.setDialogOpen(val_$);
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

    async initIt3Iterable() {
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
            let array = (await GemListUtil.toArraySync(await this.detailRowsInfo(this.getSelectedMachine(), (await GemListUtil.toArraySync((await this.getSortingLineTwins()))), (await GemListUtil.toArraySync((await this.getVacuumGripperTwins()))), (await GemListUtil.toArraySync((await this.getConveyorBeltTwins()))), (await GemListUtil.toArraySync((await this.getMultiProcessingTwins()))), (await GemListUtil.toArraySync((await this.getHighBayTwins()))), (await GemListUtil.toArraySync((await this.getSimulatedTwins()))), this.getSimulationService())));
            for(let index = 0; index < array.length; index++) {
                let row = array[index];
                {
                }
            }
        }
    }

    async initSelectedMachine() {
        if (!this._selectedMachineSetExternally){
            this.setSelectedMachine("");
        }
        await this.initIt3Iterable();
        await this.initIt8Iterable();
    }

    async initDialogOpen() {
        if (!this._dialogOpenSetExternally){
            this.setDialogOpen(false);
        }
        await this.initSelectedMachine();
    }

    async initSimulatedSamples() {
        if (!this._simulatedSamplesSetExternally){
            this.setSimulatedSamplesInternal((await GemListUtil.toArraySync((await FtdtManager.getSimulatedActivitySampleList()))));
        }
        await this.initDialogOpen();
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

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initSimPackages();
    }

    async initActivitySamples() {
        if (!this._activitySamplesSetExternally){
            this.setActivitySamplesInternal((await GemListUtil.toArraySync((await FtdtManager.getActivitySampleList()))));
        }
        await this.initSimulationService();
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
        await CommandManager.executeCommand<any>(new SimulatedActivitySample_subscribeManagerEvents());
        await this.initSortingLineTwins();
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

    public async notifySimulatedActivitySampleDeleted(gemId_$: number) {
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

    public async notifySimulatedActivitySampleAdded(val_$: SimulatedActivitySample) {
        this.notifySimulatedSamplesObservers();
    }
}
MonitoringTOP["__class"] = "gui.MonitoringTOP";
MonitoringTOP["__interfaces"] = ["ftdt.FtdtObserver"];




