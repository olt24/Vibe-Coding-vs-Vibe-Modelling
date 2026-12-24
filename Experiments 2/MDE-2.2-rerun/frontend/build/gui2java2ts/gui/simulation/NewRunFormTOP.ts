/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { Simulation } from 'dtps/Simulation';
import { StringHelper } from '@umlp/commonj2ts';
import { Option } from '@umlp/input';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class NewRunFormTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = NewRunFormTOP.nextId++;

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
            let hash: number = NewRunFormTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.NewRunForm" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _simulations: Array<Simulation>;

    _simulationsSetExternally: boolean;

    /*private*/ _simulationName: string;

    _simulationNameSetExternally: boolean;

    /*private*/ _speed: string;

    _speedSetExternally: boolean;

    /*private*/ _mode: string;

    _modeSetExternally: boolean;

    /*private*/ _sortingLineChosen: boolean;

    _sortingLineChosenSetExternally: boolean;

    /*private*/ _vacuumGripper1Chosen: boolean;

    _vacuumGripper1ChosenSetExternally: boolean;

    /*private*/ _conveyorBeltChosen: boolean;

    _conveyorBeltChosenSetExternally: boolean;

    /*private*/ _vacuumGripper2Chosen: boolean;

    _vacuumGripper2ChosenSetExternally: boolean;

    /*private*/ _multiProcessingChosen: boolean;

    _multiProcessingChosenSetExternally: boolean;

    /*private*/ _highBayChosen: boolean;

    _highBayChosenSetExternally: boolean;

    /*private*/ _errorChance: string;

    _errorChanceSetExternally: boolean;

    /*private*/ _nonRecoverableShare: string;

    _nonRecoverableShareSetExternally: boolean;

    /*private*/ _retries: string;

    _retriesSetExternally: boolean;

    /*private*/ _recoveryTime: string;

    _recoveryTimeSetExternally: boolean;

    /*private*/ _redCount: string;

    _redCountSetExternally: boolean;

    /*private*/ _blueCount: string;

    _blueCountSetExternally: boolean;

    /*private*/ _packageOrder: string;

    _packageOrderSetExternally: boolean;

    /*private*/ _seed: string;

    _seedSetExternally: boolean;

    /*private*/ _verboseLog: boolean;

    _verboseLogSetExternally: boolean;

    /*private*/ _problem: string;

    _problemSetExternally: boolean;

    public constructor() {
        if (this._simulations === undefined) { this._simulations = null; }
        this._simulationsSetExternally = false;
        if (this._simulationName === undefined) { this._simulationName = null; }
        this._simulationNameSetExternally = false;
        if (this._speed === undefined) { this._speed = null; }
        this._speedSetExternally = false;
        if (this._mode === undefined) { this._mode = null; }
        this._modeSetExternally = false;
        if (this._sortingLineChosen === undefined) { this._sortingLineChosen = null; }
        this._sortingLineChosenSetExternally = false;
        if (this._vacuumGripper1Chosen === undefined) { this._vacuumGripper1Chosen = null; }
        this._vacuumGripper1ChosenSetExternally = false;
        if (this._conveyorBeltChosen === undefined) { this._conveyorBeltChosen = null; }
        this._conveyorBeltChosenSetExternally = false;
        if (this._vacuumGripper2Chosen === undefined) { this._vacuumGripper2Chosen = null; }
        this._vacuumGripper2ChosenSetExternally = false;
        if (this._multiProcessingChosen === undefined) { this._multiProcessingChosen = null; }
        this._multiProcessingChosenSetExternally = false;
        if (this._highBayChosen === undefined) { this._highBayChosen = null; }
        this._highBayChosenSetExternally = false;
        if (this._errorChance === undefined) { this._errorChance = null; }
        this._errorChanceSetExternally = false;
        if (this._nonRecoverableShare === undefined) { this._nonRecoverableShare = null; }
        this._nonRecoverableShareSetExternally = false;
        if (this._retries === undefined) { this._retries = null; }
        this._retriesSetExternally = false;
        if (this._recoveryTime === undefined) { this._recoveryTime = null; }
        this._recoveryTimeSetExternally = false;
        if (this._redCount === undefined) { this._redCount = null; }
        this._redCountSetExternally = false;
        if (this._blueCount === undefined) { this._blueCount = null; }
        this._blueCountSetExternally = false;
        if (this._packageOrder === undefined) { this._packageOrder = null; }
        this._packageOrderSetExternally = false;
        if (this._seed === undefined) { this._seed = null; }
        this._seedSetExternally = false;
        if (this._verboseLog === undefined) { this._verboseLog = null; }
        this._verboseLogSetExternally = false;
        if (this._problem === undefined) { this._problem = null; }
        this._problemSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulations", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getSimulationsForAngular__update();
    }

    public async setSimulations(val: Array<Simulation>) {
        this._simulationsSetExternally = true;
        this._simulations = val;
        this.notifySimulationsObservers();
    }

    setSimulationsInternal(val: Array<Simulation>) {
        this._simulations = val;
    }

    public getSimulationName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._simulationName;
    }

    private getSimulationNameForAngular__CachedResult: string = undefined;
    public getSimulationNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationNameForAngular__CachedResult === undefined) {
            this.getSimulationNameForAngular__CachedResult = null;
            this.getSimulationNameForAngular__update();
        }
        return this.getSimulationNameForAngular__CachedResult;
    }

    public getSimulationNameForAngular__update(): void {
        
        Promise.resolve(this.getSimulationNameForAngular(
            this.createDomainObserverRegisterFunction('getSimulationNameForAngular__update' + this.computeHash([]), () => this.getSimulationNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationNameForAngular__update' + this.computeHash([]), () => this.getSimulationNameForAngular__update())
        )).then(__v => this.getSimulationNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSimulationName(__regObsToDomainObj, __regObsToStateVar), "_simulationName");
    }

    public notifySimulationNameObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simulationName", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getSimulationNameForAngular__update();
    }

    public setSimulationName(val: string) {
        this._simulationNameSetExternally = true;
        this._simulationName = val;
        this.notifySimulationNameObservers();
    }

    setSimulationNameInternal(val: string) {
        this._simulationName = val;
    }

    public getSpeed(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._speed;
    }

    private getSpeedForAngular__CachedResult: string = undefined;
    public getSpeedForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedForAngular__CachedResult === undefined) {
            this.getSpeedForAngular__CachedResult = null;
            this.getSpeedForAngular__update();
        }
        return this.getSpeedForAngular__CachedResult;
    }

    public getSpeedForAngular__update(): void {
        
        Promise.resolve(this.getSpeedForAngular(
            this.createDomainObserverRegisterFunction('getSpeedForAngular__update' + this.computeHash([]), () => this.getSpeedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedForAngular__update' + this.computeHash([]), () => this.getSpeedForAngular__update())
        )).then(__v => this.getSpeedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSpeed(__regObsToDomainObj, __regObsToStateVar), "_speed");
    }

    public notifySpeedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_speed", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getSpeedForAngular__update();
    }

    public setSpeed(val: string) {
        this._speedSetExternally = true;
        this._speed = val;
        this.notifySpeedObservers();
    }

    setSpeedInternal(val: string) {
        this._speed = val;
    }

    public getMode(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._mode;
    }

    private getModeForAngular__CachedResult: string = undefined;
    public getModeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeForAngular__CachedResult === undefined) {
            this.getModeForAngular__CachedResult = null;
            this.getModeForAngular__update();
        }
        return this.getModeForAngular__CachedResult;
    }

    public getModeForAngular__update(): void {
        
        Promise.resolve(this.getModeForAngular(
            this.createDomainObserverRegisterFunction('getModeForAngular__update' + this.computeHash([]), () => this.getModeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeForAngular__update' + this.computeHash([]), () => this.getModeForAngular__update())
        )).then(__v => this.getModeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode");
    }

    public notifyModeObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_mode", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getModeForAngular__update();
    }

    public setMode(val: string) {
        this._modeSetExternally = true;
        this._mode = val;
        this.notifyModeObservers();
    }

    setModeInternal(val: string) {
        this._mode = val;
    }

    public isSortingLineChosen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._sortingLineChosen;
    }

    private isSortingLineChosenForAngular__CachedResult: boolean = undefined;
    public isSortingLineChosenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isSortingLineChosenForAngular__CachedResult === undefined) {
            this.isSortingLineChosenForAngular__CachedResult = null;
            this.isSortingLineChosenForAngular__update();
        }
        return this.isSortingLineChosenForAngular__CachedResult;
    }

    public isSortingLineChosenForAngular__update(): void {
        
        Promise.resolve(this.isSortingLineChosenForAngular(
            this.createDomainObserverRegisterFunction('isSortingLineChosenForAngular__update' + this.computeHash([]), () => this.isSortingLineChosenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isSortingLineChosenForAngular__update' + this.computeHash([]), () => this.isSortingLineChosenForAngular__update())
        )).then(__v => this.isSortingLineChosenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isSortingLineChosenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isSortingLineChosen(__regObsToDomainObj, __regObsToStateVar), "_sortingLineChosen");
    }

    public notifySortingLineChosenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_sortingLineChosen", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.isSortingLineChosenForAngular__update();
    }

    public setSortingLineChosen(val: boolean) {
        this._sortingLineChosenSetExternally = true;
        this._sortingLineChosen = val;
        this.notifySortingLineChosenObservers();
    }

    setSortingLineChosenInternal(val: boolean) {
        this._sortingLineChosen = val;
    }

    public isVacuumGripper1Chosen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._vacuumGripper1Chosen;
    }

    private isVacuumGripper1ChosenForAngular__CachedResult: boolean = undefined;
    public isVacuumGripper1ChosenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isVacuumGripper1ChosenForAngular__CachedResult === undefined) {
            this.isVacuumGripper1ChosenForAngular__CachedResult = null;
            this.isVacuumGripper1ChosenForAngular__update();
        }
        return this.isVacuumGripper1ChosenForAngular__CachedResult;
    }

    public isVacuumGripper1ChosenForAngular__update(): void {
        
        Promise.resolve(this.isVacuumGripper1ChosenForAngular(
            this.createDomainObserverRegisterFunction('isVacuumGripper1ChosenForAngular__update' + this.computeHash([]), () => this.isVacuumGripper1ChosenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isVacuumGripper1ChosenForAngular__update' + this.computeHash([]), () => this.isVacuumGripper1ChosenForAngular__update())
        )).then(__v => this.isVacuumGripper1ChosenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isVacuumGripper1ChosenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isVacuumGripper1Chosen(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper1Chosen");
    }

    public notifyVacuumGripper1ChosenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripper1Chosen", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.isVacuumGripper1ChosenForAngular__update();
    }

    public setVacuumGripper1Chosen(val: boolean) {
        this._vacuumGripper1ChosenSetExternally = true;
        this._vacuumGripper1Chosen = val;
        this.notifyVacuumGripper1ChosenObservers();
    }

    setVacuumGripper1ChosenInternal(val: boolean) {
        this._vacuumGripper1Chosen = val;
    }

    public isConveyorBeltChosen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._conveyorBeltChosen;
    }

    private isConveyorBeltChosenForAngular__CachedResult: boolean = undefined;
    public isConveyorBeltChosenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isConveyorBeltChosenForAngular__CachedResult === undefined) {
            this.isConveyorBeltChosenForAngular__CachedResult = null;
            this.isConveyorBeltChosenForAngular__update();
        }
        return this.isConveyorBeltChosenForAngular__CachedResult;
    }

    public isConveyorBeltChosenForAngular__update(): void {
        
        Promise.resolve(this.isConveyorBeltChosenForAngular(
            this.createDomainObserverRegisterFunction('isConveyorBeltChosenForAngular__update' + this.computeHash([]), () => this.isConveyorBeltChosenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isConveyorBeltChosenForAngular__update' + this.computeHash([]), () => this.isConveyorBeltChosenForAngular__update())
        )).then(__v => this.isConveyorBeltChosenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isConveyorBeltChosenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isConveyorBeltChosen(__regObsToDomainObj, __regObsToStateVar), "_conveyorBeltChosen");
    }

    public notifyConveyorBeltChosenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_conveyorBeltChosen", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.isConveyorBeltChosenForAngular__update();
    }

    public setConveyorBeltChosen(val: boolean) {
        this._conveyorBeltChosenSetExternally = true;
        this._conveyorBeltChosen = val;
        this.notifyConveyorBeltChosenObservers();
    }

    setConveyorBeltChosenInternal(val: boolean) {
        this._conveyorBeltChosen = val;
    }

    public isVacuumGripper2Chosen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._vacuumGripper2Chosen;
    }

    private isVacuumGripper2ChosenForAngular__CachedResult: boolean = undefined;
    public isVacuumGripper2ChosenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isVacuumGripper2ChosenForAngular__CachedResult === undefined) {
            this.isVacuumGripper2ChosenForAngular__CachedResult = null;
            this.isVacuumGripper2ChosenForAngular__update();
        }
        return this.isVacuumGripper2ChosenForAngular__CachedResult;
    }

    public isVacuumGripper2ChosenForAngular__update(): void {
        
        Promise.resolve(this.isVacuumGripper2ChosenForAngular(
            this.createDomainObserverRegisterFunction('isVacuumGripper2ChosenForAngular__update' + this.computeHash([]), () => this.isVacuumGripper2ChosenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isVacuumGripper2ChosenForAngular__update' + this.computeHash([]), () => this.isVacuumGripper2ChosenForAngular__update())
        )).then(__v => this.isVacuumGripper2ChosenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isVacuumGripper2ChosenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isVacuumGripper2Chosen(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper2Chosen");
    }

    public notifyVacuumGripper2ChosenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripper2Chosen", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.isVacuumGripper2ChosenForAngular__update();
    }

    public setVacuumGripper2Chosen(val: boolean) {
        this._vacuumGripper2ChosenSetExternally = true;
        this._vacuumGripper2Chosen = val;
        this.notifyVacuumGripper2ChosenObservers();
    }

    setVacuumGripper2ChosenInternal(val: boolean) {
        this._vacuumGripper2Chosen = val;
    }

    public isMultiProcessingChosen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._multiProcessingChosen;
    }

    private isMultiProcessingChosenForAngular__CachedResult: boolean = undefined;
    public isMultiProcessingChosenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isMultiProcessingChosenForAngular__CachedResult === undefined) {
            this.isMultiProcessingChosenForAngular__CachedResult = null;
            this.isMultiProcessingChosenForAngular__update();
        }
        return this.isMultiProcessingChosenForAngular__CachedResult;
    }

    public isMultiProcessingChosenForAngular__update(): void {
        
        Promise.resolve(this.isMultiProcessingChosenForAngular(
            this.createDomainObserverRegisterFunction('isMultiProcessingChosenForAngular__update' + this.computeHash([]), () => this.isMultiProcessingChosenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isMultiProcessingChosenForAngular__update' + this.computeHash([]), () => this.isMultiProcessingChosenForAngular__update())
        )).then(__v => this.isMultiProcessingChosenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isMultiProcessingChosenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isMultiProcessingChosen(__regObsToDomainObj, __regObsToStateVar), "_multiProcessingChosen");
    }

    public notifyMultiProcessingChosenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_multiProcessingChosen", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.isMultiProcessingChosenForAngular__update();
    }

    public setMultiProcessingChosen(val: boolean) {
        this._multiProcessingChosenSetExternally = true;
        this._multiProcessingChosen = val;
        this.notifyMultiProcessingChosenObservers();
    }

    setMultiProcessingChosenInternal(val: boolean) {
        this._multiProcessingChosen = val;
    }

    public isHighBayChosen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._highBayChosen;
    }

    private isHighBayChosenForAngular__CachedResult: boolean = undefined;
    public isHighBayChosenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isHighBayChosenForAngular__CachedResult === undefined) {
            this.isHighBayChosenForAngular__CachedResult = null;
            this.isHighBayChosenForAngular__update();
        }
        return this.isHighBayChosenForAngular__CachedResult;
    }

    public isHighBayChosenForAngular__update(): void {
        
        Promise.resolve(this.isHighBayChosenForAngular(
            this.createDomainObserverRegisterFunction('isHighBayChosenForAngular__update' + this.computeHash([]), () => this.isHighBayChosenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isHighBayChosenForAngular__update' + this.computeHash([]), () => this.isHighBayChosenForAngular__update())
        )).then(__v => this.isHighBayChosenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isHighBayChosenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isHighBayChosen(__regObsToDomainObj, __regObsToStateVar), "_highBayChosen");
    }

    public notifyHighBayChosenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_highBayChosen", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.isHighBayChosenForAngular__update();
    }

    public setHighBayChosen(val: boolean) {
        this._highBayChosenSetExternally = true;
        this._highBayChosen = val;
        this.notifyHighBayChosenObservers();
    }

    setHighBayChosenInternal(val: boolean) {
        this._highBayChosen = val;
    }

    public getErrorChance(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._errorChance;
    }

    private getErrorChanceForAngular__CachedResult: string = undefined;
    public getErrorChanceForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorChanceForAngular__CachedResult === undefined) {
            this.getErrorChanceForAngular__CachedResult = null;
            this.getErrorChanceForAngular__update();
        }
        return this.getErrorChanceForAngular__CachedResult;
    }

    public getErrorChanceForAngular__update(): void {
        
        Promise.resolve(this.getErrorChanceForAngular(
            this.createDomainObserverRegisterFunction('getErrorChanceForAngular__update' + this.computeHash([]), () => this.getErrorChanceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorChanceForAngular__update' + this.computeHash([]), () => this.getErrorChanceForAngular__update())
        )).then(__v => this.getErrorChanceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorChanceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getErrorChance(__regObsToDomainObj, __regObsToStateVar), "_errorChance");
    }

    public notifyErrorChanceObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_errorChance", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getErrorChanceForAngular__update();
    }

    public setErrorChance(val: string) {
        this._errorChanceSetExternally = true;
        this._errorChance = val;
        this.notifyErrorChanceObservers();
    }

    setErrorChanceInternal(val: string) {
        this._errorChance = val;
    }

    public getNonRecoverableShare(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._nonRecoverableShare;
    }

    private getNonRecoverableShareForAngular__CachedResult: string = undefined;
    public getNonRecoverableShareForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNonRecoverableShareForAngular__CachedResult === undefined) {
            this.getNonRecoverableShareForAngular__CachedResult = null;
            this.getNonRecoverableShareForAngular__update();
        }
        return this.getNonRecoverableShareForAngular__CachedResult;
    }

    public getNonRecoverableShareForAngular__update(): void {
        
        Promise.resolve(this.getNonRecoverableShareForAngular(
            this.createDomainObserverRegisterFunction('getNonRecoverableShareForAngular__update' + this.computeHash([]), () => this.getNonRecoverableShareForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNonRecoverableShareForAngular__update' + this.computeHash([]), () => this.getNonRecoverableShareForAngular__update())
        )).then(__v => this.getNonRecoverableShareForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNonRecoverableShareForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getNonRecoverableShare(__regObsToDomainObj, __regObsToStateVar), "_nonRecoverableShare");
    }

    public notifyNonRecoverableShareObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_nonRecoverableShare", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getNonRecoverableShareForAngular__update();
    }

    public setNonRecoverableShare(val: string) {
        this._nonRecoverableShareSetExternally = true;
        this._nonRecoverableShare = val;
        this.notifyNonRecoverableShareObservers();
    }

    setNonRecoverableShareInternal(val: string) {
        this._nonRecoverableShare = val;
    }

    public getRetries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._retries;
    }

    private getRetriesForAngular__CachedResult: string = undefined;
    public getRetriesForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRetriesForAngular__CachedResult === undefined) {
            this.getRetriesForAngular__CachedResult = null;
            this.getRetriesForAngular__update();
        }
        return this.getRetriesForAngular__CachedResult;
    }

    public getRetriesForAngular__update(): void {
        
        Promise.resolve(this.getRetriesForAngular(
            this.createDomainObserverRegisterFunction('getRetriesForAngular__update' + this.computeHash([]), () => this.getRetriesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRetriesForAngular__update' + this.computeHash([]), () => this.getRetriesForAngular__update())
        )).then(__v => this.getRetriesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRetriesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getRetries(__regObsToDomainObj, __regObsToStateVar), "_retries");
    }

    public notifyRetriesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_retries", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getRetriesForAngular__update();
    }

    public setRetries(val: string) {
        this._retriesSetExternally = true;
        this._retries = val;
        this.notifyRetriesObservers();
    }

    setRetriesInternal(val: string) {
        this._retries = val;
    }

    public getRecoveryTime(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._recoveryTime;
    }

    private getRecoveryTimeForAngular__CachedResult: string = undefined;
    public getRecoveryTimeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRecoveryTimeForAngular__CachedResult === undefined) {
            this.getRecoveryTimeForAngular__CachedResult = null;
            this.getRecoveryTimeForAngular__update();
        }
        return this.getRecoveryTimeForAngular__CachedResult;
    }

    public getRecoveryTimeForAngular__update(): void {
        
        Promise.resolve(this.getRecoveryTimeForAngular(
            this.createDomainObserverRegisterFunction('getRecoveryTimeForAngular__update' + this.computeHash([]), () => this.getRecoveryTimeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRecoveryTimeForAngular__update' + this.computeHash([]), () => this.getRecoveryTimeForAngular__update())
        )).then(__v => this.getRecoveryTimeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRecoveryTimeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getRecoveryTime(__regObsToDomainObj, __regObsToStateVar), "_recoveryTime");
    }

    public notifyRecoveryTimeObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_recoveryTime", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getRecoveryTimeForAngular__update();
    }

    public setRecoveryTime(val: string) {
        this._recoveryTimeSetExternally = true;
        this._recoveryTime = val;
        this.notifyRecoveryTimeObservers();
    }

    setRecoveryTimeInternal(val: string) {
        this._recoveryTime = val;
    }

    public getRedCount(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._redCount;
    }

    private getRedCountForAngular__CachedResult: string = undefined;
    public getRedCountForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRedCountForAngular__CachedResult === undefined) {
            this.getRedCountForAngular__CachedResult = null;
            this.getRedCountForAngular__update();
        }
        return this.getRedCountForAngular__CachedResult;
    }

    public getRedCountForAngular__update(): void {
        
        Promise.resolve(this.getRedCountForAngular(
            this.createDomainObserverRegisterFunction('getRedCountForAngular__update' + this.computeHash([]), () => this.getRedCountForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRedCountForAngular__update' + this.computeHash([]), () => this.getRedCountForAngular__update())
        )).then(__v => this.getRedCountForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRedCountForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getRedCount(__regObsToDomainObj, __regObsToStateVar), "_redCount");
    }

    public notifyRedCountObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_redCount", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getRedCountForAngular__update();
    }

    public setRedCount(val: string) {
        this._redCountSetExternally = true;
        this._redCount = val;
        this.notifyRedCountObservers();
    }

    setRedCountInternal(val: string) {
        this._redCount = val;
    }

    public getBlueCount(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._blueCount;
    }

    private getBlueCountForAngular__CachedResult: string = undefined;
    public getBlueCountForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBlueCountForAngular__CachedResult === undefined) {
            this.getBlueCountForAngular__CachedResult = null;
            this.getBlueCountForAngular__update();
        }
        return this.getBlueCountForAngular__CachedResult;
    }

    public getBlueCountForAngular__update(): void {
        
        Promise.resolve(this.getBlueCountForAngular(
            this.createDomainObserverRegisterFunction('getBlueCountForAngular__update' + this.computeHash([]), () => this.getBlueCountForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBlueCountForAngular__update' + this.computeHash([]), () => this.getBlueCountForAngular__update())
        )).then(__v => this.getBlueCountForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBlueCountForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getBlueCount(__regObsToDomainObj, __regObsToStateVar), "_blueCount");
    }

    public notifyBlueCountObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_blueCount", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getBlueCountForAngular__update();
    }

    public setBlueCount(val: string) {
        this._blueCountSetExternally = true;
        this._blueCount = val;
        this.notifyBlueCountObservers();
    }

    setBlueCountInternal(val: string) {
        this._blueCount = val;
    }

    public getPackageOrder(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._packageOrder;
    }

    private getPackageOrderForAngular__CachedResult: string = undefined;
    public getPackageOrderForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageOrderForAngular__CachedResult === undefined) {
            this.getPackageOrderForAngular__CachedResult = null;
            this.getPackageOrderForAngular__update();
        }
        return this.getPackageOrderForAngular__CachedResult;
    }

    public getPackageOrderForAngular__update(): void {
        
        Promise.resolve(this.getPackageOrderForAngular(
            this.createDomainObserverRegisterFunction('getPackageOrderForAngular__update' + this.computeHash([]), () => this.getPackageOrderForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageOrderForAngular__update' + this.computeHash([]), () => this.getPackageOrderForAngular__update())
        )).then(__v => this.getPackageOrderForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageOrderForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getPackageOrder(__regObsToDomainObj, __regObsToStateVar), "_packageOrder");
    }

    public notifyPackageOrderObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_packageOrder", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getPackageOrderForAngular__update();
    }

    public setPackageOrder(val: string) {
        this._packageOrderSetExternally = true;
        this._packageOrder = val;
        this.notifyPackageOrderObservers();
    }

    setPackageOrderInternal(val: string) {
        this._packageOrder = val;
    }

    public getSeed(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._seed;
    }

    private getSeedForAngular__CachedResult: string = undefined;
    public getSeedForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSeedForAngular__CachedResult === undefined) {
            this.getSeedForAngular__CachedResult = null;
            this.getSeedForAngular__update();
        }
        return this.getSeedForAngular__CachedResult;
    }

    public getSeedForAngular__update(): void {
        
        Promise.resolve(this.getSeedForAngular(
            this.createDomainObserverRegisterFunction('getSeedForAngular__update' + this.computeHash([]), () => this.getSeedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSeedForAngular__update' + this.computeHash([]), () => this.getSeedForAngular__update())
        )).then(__v => this.getSeedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSeedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSeed(__regObsToDomainObj, __regObsToStateVar), "_seed");
    }

    public notifySeedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_seed", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getSeedForAngular__update();
    }

    public setSeed(val: string) {
        this._seedSetExternally = true;
        this._seed = val;
        this.notifySeedObservers();
    }

    setSeedInternal(val: string) {
        this._seed = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_verboseLog", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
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

    public getProblem(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._problem;
    }

    private getProblemForAngular__CachedResult: string = undefined;
    public getProblemForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemForAngular__CachedResult === undefined) {
            this.getProblemForAngular__CachedResult = null;
            this.getProblemForAngular__update();
        }
        return this.getProblemForAngular__CachedResult;
    }

    public getProblemForAngular__update(): void {
        
        Promise.resolve(this.getProblemForAngular(
            this.createDomainObserverRegisterFunction('getProblemForAngular__update' + this.computeHash([]), () => this.getProblemForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProblemForAngular__update' + this.computeHash([]), () => this.getProblemForAngular__update())
        )).then(__v => this.getProblemForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProblemForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getProblem(__regObsToDomainObj, __regObsToStateVar), "_problem");
    }

    public notifyProblemObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_problem", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getProblemForAngular__update();
    }

    public setProblem(val: string) {
        this._problemSetExternally = true;
        this._problem = val;
        this.notifyProblemObservers();
    }

    setProblemInternal(val: string) {
        this._problem = val;
    }

    public getNameInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "17rem";
        return val_$;
    }

    private getNameInputWidthForAngular__CachedResult: string = undefined;
    public getNameInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameInputWidthForAngular__CachedResult === undefined) {
            this.getNameInputWidthForAngular__CachedResult = null;
            this.getNameInputWidthForAngular__update();
        }
        return this.getNameInputWidthForAngular__CachedResult;
    }

    public getNameInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getNameInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getNameInputWidthForAngular__update' + this.computeHash([]), () => this.getNameInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameInputWidthForAngular__update' + this.computeHash([]), () => this.getNameInputWidthForAngular__update())
        )).then(__v => this.getNameInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameInputWidth(__regObsToDomainObj, __regObsToStateVar);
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
        const val_$: string = __regObsToStateVar(this.getSimulationName(__regObsToDomainObj, __regObsToStateVar), "_simulationName");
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
        this.setSimulationName(val_$);
    }

    public async speedOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getSpeedInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "11rem";
        return val_$;
    }

    private getSpeedInputWidthForAngular__CachedResult: string = undefined;
    public getSpeedInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedInputWidthForAngular__CachedResult === undefined) {
            this.getSpeedInputWidthForAngular__CachedResult = null;
            this.getSpeedInputWidthForAngular__update();
        }
        return this.getSpeedInputWidthForAngular__CachedResult;
    }

    public getSpeedInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getSpeedInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getSpeedInputWidthForAngular__update' + this.computeHash([]), () => this.getSpeedInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedInputWidthForAngular__update' + this.computeHash([]), () => this.getSpeedInputWidthForAngular__update())
        )).then(__v => this.getSpeedInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSpeedInputWidth(__regObsToDomainObj, __regObsToStateVar);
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
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.speedOptions(__regObsToDomainObj, __regObsToStateVar)));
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
        const val_$: string = __regObsToStateVar(this.getSpeed(__regObsToDomainObj, __regObsToStateVar), "_speed");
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
        this.setSpeed(val_$);
    }

    public async modeOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getModeInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "11rem";
        return val_$;
    }

    private getModeInputWidthForAngular__CachedResult: string = undefined;
    public getModeInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeInputWidthForAngular__CachedResult === undefined) {
            this.getModeInputWidthForAngular__CachedResult = null;
            this.getModeInputWidthForAngular__update();
        }
        return this.getModeInputWidthForAngular__CachedResult;
    }

    public getModeInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getModeInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getModeInputWidthForAngular__update' + this.computeHash([]), () => this.getModeInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeInputWidthForAngular__update' + this.computeHash([]), () => this.getModeInputWidthForAngular__update())
        )).then(__v => this.getModeInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getModeInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Mode";
        return val_$;
    }

    private getModeInputLabelTextForAngular__CachedResult: string = undefined;
    public getModeInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeInputLabelTextForAngular__CachedResult === undefined) {
            this.getModeInputLabelTextForAngular__CachedResult = null;
            this.getModeInputLabelTextForAngular__update();
        }
        return this.getModeInputLabelTextForAngular__CachedResult;
    }

    public getModeInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getModeInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getModeInputLabelTextForAngular__update' + this.computeHash([]), () => this.getModeInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeInputLabelTextForAngular__update' + this.computeHash([]), () => this.getModeInputLabelTextForAngular__update())
        )).then(__v => this.getModeInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getModeInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.modeOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getModeInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getModeInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeInputOptionsForAngular__CachedResult === undefined) {
            this.getModeInputOptionsForAngular__CachedResult = null;
            this.getModeInputOptionsForAngular__update();
        }
        return this.getModeInputOptionsForAngular__CachedResult;
    }

    public getModeInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getModeInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getModeInputOptionsForAngular__update' + this.computeHash([]), () => this.getModeInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeInputOptionsForAngular__update' + this.computeHash([]), () => this.getModeInputOptionsForAngular__update())
        )).then(__v => this.getModeInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getModeInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getModeInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getModeInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode");
        return val_$;
    }

    private getModeInputEntryForAngular__CachedResult: string = undefined;
    public getModeInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeInputEntryForAngular__CachedResult === undefined) {
            this.getModeInputEntryForAngular__CachedResult = null;
            this.getModeInputEntryForAngular__update();
        }
        return this.getModeInputEntryForAngular__CachedResult;
    }

    public getModeInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getModeInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getModeInputEntryForAngular__update' + this.computeHash([]), () => this.getModeInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeInputEntryForAngular__update' + this.computeHash([]), () => this.getModeInputEntryForAngular__update())
        )).then(__v => this.getModeInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertModeInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setModeInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertModeInputEntry(conv_val_$);
        this.setMode(val_$);
    }

    public getGeneralRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getGeneralRowColGapForAngular__CachedResult: string = undefined;
    public getGeneralRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGeneralRowColGapForAngular__CachedResult === undefined) {
            this.getGeneralRowColGapForAngular__CachedResult = null;
            this.getGeneralRowColGapForAngular__update();
        }
        return this.getGeneralRowColGapForAngular__CachedResult;
    }

    public getGeneralRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getGeneralRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getGeneralRowColGapForAngular__update' + this.computeHash([]), () => this.getGeneralRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGeneralRowColGapForAngular__update' + this.computeHash([]), () => this.getGeneralRowColGapForAngular__update())
        )).then(__v => this.getGeneralRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGeneralRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGeneralRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGeneralRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getGeneralRowRowGapForAngular__CachedResult: string = undefined;
    public getGeneralRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGeneralRowRowGapForAngular__CachedResult === undefined) {
            this.getGeneralRowRowGapForAngular__CachedResult = null;
            this.getGeneralRowRowGapForAngular__update();
        }
        return this.getGeneralRowRowGapForAngular__CachedResult;
    }

    public getGeneralRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getGeneralRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getGeneralRowRowGapForAngular__update' + this.computeHash([]), () => this.getGeneralRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGeneralRowRowGapForAngular__update' + this.computeHash([]), () => this.getGeneralRowRowGapForAngular__update())
        )).then(__v => this.getGeneralRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGeneralRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGeneralRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGeneralRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getGeneralRowWrapForAngular__CachedResult: string = undefined;
    public getGeneralRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGeneralRowWrapForAngular__CachedResult === undefined) {
            this.getGeneralRowWrapForAngular__CachedResult = null;
            this.getGeneralRowWrapForAngular__update();
        }
        return this.getGeneralRowWrapForAngular__CachedResult;
    }

    public getGeneralRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getGeneralRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getGeneralRowWrapForAngular__update' + this.computeHash([]), () => this.getGeneralRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGeneralRowWrapForAngular__update' + this.computeHash([]), () => this.getGeneralRowWrapForAngular__update())
        )).then(__v => this.getGeneralRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGeneralRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGeneralRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGeneralRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getGeneralRowHeightForAngular__CachedResult: string = undefined;
    public getGeneralRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGeneralRowHeightForAngular__CachedResult === undefined) {
            this.getGeneralRowHeightForAngular__CachedResult = null;
            this.getGeneralRowHeightForAngular__update();
        }
        return this.getGeneralRowHeightForAngular__CachedResult;
    }

    public getGeneralRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getGeneralRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getGeneralRowHeightForAngular__update' + this.computeHash([]), () => this.getGeneralRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGeneralRowHeightForAngular__update' + this.computeHash([]), () => this.getGeneralRowHeightForAngular__update())
        )).then(__v => this.getGeneralRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGeneralRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGeneralRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public isPartial(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getSortingLineBoxLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "sortingLine";
        return val_$;
    }

    private getSortingLineBoxLabelTextForAngular__CachedResult: string = undefined;
    public getSortingLineBoxLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineBoxLabelTextForAngular__CachedResult === undefined) {
            this.getSortingLineBoxLabelTextForAngular__CachedResult = null;
            this.getSortingLineBoxLabelTextForAngular__update();
        }
        return this.getSortingLineBoxLabelTextForAngular__CachedResult;
    }

    public getSortingLineBoxLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineBoxLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineBoxLabelTextForAngular__update' + this.computeHash([]), () => this.getSortingLineBoxLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineBoxLabelTextForAngular__update' + this.computeHash([]), () => this.getSortingLineBoxLabelTextForAngular__update())
        )).then(__v => this.getSortingLineBoxLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineBoxLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineBoxLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLineBoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isSortingLineChosen(__regObsToDomainObj, __regObsToStateVar), "_sortingLineChosen");
        return val_$;
    }

    private getSortingLineBoxCheckedForAngular__CachedResult: boolean = undefined;
    public getSortingLineBoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineBoxCheckedForAngular__CachedResult === undefined) {
            this.getSortingLineBoxCheckedForAngular__CachedResult = null;
            this.getSortingLineBoxCheckedForAngular__update();
        }
        return this.getSortingLineBoxCheckedForAngular__CachedResult;
    }

    public getSortingLineBoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineBoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineBoxCheckedForAngular__update' + this.computeHash([]), () => this.getSortingLineBoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineBoxCheckedForAngular__update' + this.computeHash([]), () => this.getSortingLineBoxCheckedForAngular__update())
        )).then(__v => this.getSortingLineBoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineBoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getSortingLineBoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSortingLineBoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setSortingLineBoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertSortingLineBoxChecked(conv_val_$);
        this.setSortingLineChosen(val_$);
    }

    public getVacuumGripper1BoxLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "vacuumGripper-1";
        return val_$;
    }

    private getVacuumGripper1BoxLabelTextForAngular__CachedResult: string = undefined;
    public getVacuumGripper1BoxLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1BoxLabelTextForAngular__CachedResult === undefined) {
            this.getVacuumGripper1BoxLabelTextForAngular__CachedResult = null;
            this.getVacuumGripper1BoxLabelTextForAngular__update();
        }
        return this.getVacuumGripper1BoxLabelTextForAngular__CachedResult;
    }

    public getVacuumGripper1BoxLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper1BoxLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper1BoxLabelTextForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1BoxLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1BoxLabelTextForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1BoxLabelTextForAngular__update())
        )).then(__v => this.getVacuumGripper1BoxLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper1BoxLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper1BoxLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper1BoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isVacuumGripper1Chosen(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper1Chosen");
        return val_$;
    }

    private getVacuumGripper1BoxCheckedForAngular__CachedResult: boolean = undefined;
    public getVacuumGripper1BoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1BoxCheckedForAngular__CachedResult === undefined) {
            this.getVacuumGripper1BoxCheckedForAngular__CachedResult = null;
            this.getVacuumGripper1BoxCheckedForAngular__update();
        }
        return this.getVacuumGripper1BoxCheckedForAngular__CachedResult;
    }

    public getVacuumGripper1BoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper1BoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper1BoxCheckedForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1BoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1BoxCheckedForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1BoxCheckedForAngular__update())
        )).then(__v => this.getVacuumGripper1BoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper1BoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getVacuumGripper1BoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertVacuumGripper1BoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setVacuumGripper1BoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertVacuumGripper1BoxChecked(conv_val_$);
        this.setVacuumGripper1Chosen(val_$);
    }

    public getConveyorBeltBoxLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "conveyorBelt";
        return val_$;
    }

    private getConveyorBeltBoxLabelTextForAngular__CachedResult: string = undefined;
    public getConveyorBeltBoxLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltBoxLabelTextForAngular__CachedResult === undefined) {
            this.getConveyorBeltBoxLabelTextForAngular__CachedResult = null;
            this.getConveyorBeltBoxLabelTextForAngular__update();
        }
        return this.getConveyorBeltBoxLabelTextForAngular__CachedResult;
    }

    public getConveyorBeltBoxLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltBoxLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltBoxLabelTextForAngular__update' + this.computeHash([]), () => this.getConveyorBeltBoxLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltBoxLabelTextForAngular__update' + this.computeHash([]), () => this.getConveyorBeltBoxLabelTextForAngular__update())
        )).then(__v => this.getConveyorBeltBoxLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBeltBoxLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBeltBoxLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBeltBoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isConveyorBeltChosen(__regObsToDomainObj, __regObsToStateVar), "_conveyorBeltChosen");
        return val_$;
    }

    private getConveyorBeltBoxCheckedForAngular__CachedResult: boolean = undefined;
    public getConveyorBeltBoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltBoxCheckedForAngular__CachedResult === undefined) {
            this.getConveyorBeltBoxCheckedForAngular__CachedResult = null;
            this.getConveyorBeltBoxCheckedForAngular__update();
        }
        return this.getConveyorBeltBoxCheckedForAngular__CachedResult;
    }

    public getConveyorBeltBoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltBoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltBoxCheckedForAngular__update' + this.computeHash([]), () => this.getConveyorBeltBoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltBoxCheckedForAngular__update' + this.computeHash([]), () => this.getConveyorBeltBoxCheckedForAngular__update())
        )).then(__v => this.getConveyorBeltBoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBeltBoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getConveyorBeltBoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertConveyorBeltBoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setConveyorBeltBoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertConveyorBeltBoxChecked(conv_val_$);
        this.setConveyorBeltChosen(val_$);
    }

    public getVacuumGripper2BoxLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "vacuumGripper-2";
        return val_$;
    }

    private getVacuumGripper2BoxLabelTextForAngular__CachedResult: string = undefined;
    public getVacuumGripper2BoxLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2BoxLabelTextForAngular__CachedResult === undefined) {
            this.getVacuumGripper2BoxLabelTextForAngular__CachedResult = null;
            this.getVacuumGripper2BoxLabelTextForAngular__update();
        }
        return this.getVacuumGripper2BoxLabelTextForAngular__CachedResult;
    }

    public getVacuumGripper2BoxLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper2BoxLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper2BoxLabelTextForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2BoxLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2BoxLabelTextForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2BoxLabelTextForAngular__update())
        )).then(__v => this.getVacuumGripper2BoxLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper2BoxLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper2BoxLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper2BoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isVacuumGripper2Chosen(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper2Chosen");
        return val_$;
    }

    private getVacuumGripper2BoxCheckedForAngular__CachedResult: boolean = undefined;
    public getVacuumGripper2BoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2BoxCheckedForAngular__CachedResult === undefined) {
            this.getVacuumGripper2BoxCheckedForAngular__CachedResult = null;
            this.getVacuumGripper2BoxCheckedForAngular__update();
        }
        return this.getVacuumGripper2BoxCheckedForAngular__CachedResult;
    }

    public getVacuumGripper2BoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper2BoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper2BoxCheckedForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2BoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2BoxCheckedForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2BoxCheckedForAngular__update())
        )).then(__v => this.getVacuumGripper2BoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper2BoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getVacuumGripper2BoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertVacuumGripper2BoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setVacuumGripper2BoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertVacuumGripper2BoxChecked(conv_val_$);
        this.setVacuumGripper2Chosen(val_$);
    }

    public getMultiProcessingBoxLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "multiProcessing";
        return val_$;
    }

    private getMultiProcessingBoxLabelTextForAngular__CachedResult: string = undefined;
    public getMultiProcessingBoxLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingBoxLabelTextForAngular__CachedResult === undefined) {
            this.getMultiProcessingBoxLabelTextForAngular__CachedResult = null;
            this.getMultiProcessingBoxLabelTextForAngular__update();
        }
        return this.getMultiProcessingBoxLabelTextForAngular__CachedResult;
    }

    public getMultiProcessingBoxLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingBoxLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingBoxLabelTextForAngular__update' + this.computeHash([]), () => this.getMultiProcessingBoxLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingBoxLabelTextForAngular__update' + this.computeHash([]), () => this.getMultiProcessingBoxLabelTextForAngular__update())
        )).then(__v => this.getMultiProcessingBoxLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingBoxLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingBoxLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessingBoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isMultiProcessingChosen(__regObsToDomainObj, __regObsToStateVar), "_multiProcessingChosen");
        return val_$;
    }

    private getMultiProcessingBoxCheckedForAngular__CachedResult: boolean = undefined;
    public getMultiProcessingBoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingBoxCheckedForAngular__CachedResult === undefined) {
            this.getMultiProcessingBoxCheckedForAngular__CachedResult = null;
            this.getMultiProcessingBoxCheckedForAngular__update();
        }
        return this.getMultiProcessingBoxCheckedForAngular__CachedResult;
    }

    public getMultiProcessingBoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingBoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingBoxCheckedForAngular__update' + this.computeHash([]), () => this.getMultiProcessingBoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingBoxCheckedForAngular__update' + this.computeHash([]), () => this.getMultiProcessingBoxCheckedForAngular__update())
        )).then(__v => this.getMultiProcessingBoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingBoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getMultiProcessingBoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMultiProcessingBoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setMultiProcessingBoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertMultiProcessingBoxChecked(conv_val_$);
        this.setMultiProcessingChosen(val_$);
    }

    public getHighBayBoxLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "highBay";
        return val_$;
    }

    private getHighBayBoxLabelTextForAngular__CachedResult: string = undefined;
    public getHighBayBoxLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayBoxLabelTextForAngular__CachedResult === undefined) {
            this.getHighBayBoxLabelTextForAngular__CachedResult = null;
            this.getHighBayBoxLabelTextForAngular__update();
        }
        return this.getHighBayBoxLabelTextForAngular__CachedResult;
    }

    public getHighBayBoxLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getHighBayBoxLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getHighBayBoxLabelTextForAngular__update' + this.computeHash([]), () => this.getHighBayBoxLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayBoxLabelTextForAngular__update' + this.computeHash([]), () => this.getHighBayBoxLabelTextForAngular__update())
        )).then(__v => this.getHighBayBoxLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayBoxLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayBoxLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayBoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isHighBayChosen(__regObsToDomainObj, __regObsToStateVar), "_highBayChosen");
        return val_$;
    }

    private getHighBayBoxCheckedForAngular__CachedResult: boolean = undefined;
    public getHighBayBoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayBoxCheckedForAngular__CachedResult === undefined) {
            this.getHighBayBoxCheckedForAngular__CachedResult = null;
            this.getHighBayBoxCheckedForAngular__update();
        }
        return this.getHighBayBoxCheckedForAngular__CachedResult;
    }

    public getHighBayBoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getHighBayBoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getHighBayBoxCheckedForAngular__update' + this.computeHash([]), () => this.getHighBayBoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayBoxCheckedForAngular__update' + this.computeHash([]), () => this.getHighBayBoxCheckedForAngular__update())
        )).then(__v => this.getHighBayBoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayBoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getHighBayBoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertHighBayBoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setHighBayBoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertHighBayBoxChecked(conv_val_$);
        this.setHighBayChosen(val_$);
    }

    public getMachineRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getMachineRowColGapForAngular__CachedResult: string = undefined;
    public getMachineRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineRowColGapForAngular__CachedResult === undefined) {
            this.getMachineRowColGapForAngular__CachedResult = null;
            this.getMachineRowColGapForAngular__update();
        }
        return this.getMachineRowColGapForAngular__CachedResult;
    }

    public getMachineRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getMachineRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getMachineRowColGapForAngular__update' + this.computeHash([]), () => this.getMachineRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineRowColGapForAngular__update' + this.computeHash([]), () => this.getMachineRowColGapForAngular__update())
        )).then(__v => this.getMachineRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getMachineRowRowGapForAngular__CachedResult: string = undefined;
    public getMachineRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineRowRowGapForAngular__CachedResult === undefined) {
            this.getMachineRowRowGapForAngular__CachedResult = null;
            this.getMachineRowRowGapForAngular__update();
        }
        return this.getMachineRowRowGapForAngular__CachedResult;
    }

    public getMachineRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMachineRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMachineRowRowGapForAngular__update' + this.computeHash([]), () => this.getMachineRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineRowRowGapForAngular__update' + this.computeHash([]), () => this.getMachineRowRowGapForAngular__update())
        )).then(__v => this.getMachineRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getMachineRowWrapForAngular__CachedResult: string = undefined;
    public getMachineRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineRowWrapForAngular__CachedResult === undefined) {
            this.getMachineRowWrapForAngular__CachedResult = null;
            this.getMachineRowWrapForAngular__update();
        }
        return this.getMachineRowWrapForAngular__CachedResult;
    }

    public getMachineRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getMachineRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getMachineRowWrapForAngular__update' + this.computeHash([]), () => this.getMachineRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineRowWrapForAngular__update' + this.computeHash([]), () => this.getMachineRowWrapForAngular__update())
        )).then(__v => this.getMachineRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineRowHeightForAngular__CachedResult: string = undefined;
    public getMachineRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineRowHeightForAngular__CachedResult === undefined) {
            this.getMachineRowHeightForAngular__CachedResult = null;
            this.getMachineRowHeightForAngular__update();
        }
        return this.getMachineRowHeightForAngular__CachedResult;
    }

    public getMachineRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineRowHeightForAngular__update' + this.computeHash([]), () => this.getMachineRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineRowHeightForAngular__update' + this.computeHash([]), () => this.getMachineRowHeightForAngular__update())
        )).then(__v => this.getMachineRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isPartial(__regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode"), __regObsToDomainObj, __regObsToStateVar);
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

    public getErrorChanceInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "17rem";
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

    public getErrorChanceInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Error chance per transition (%)";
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

    public getErrorChanceInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getErrorChanceInputInputTypeForAngular__CachedResult: string = undefined;
    public getErrorChanceInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorChanceInputInputTypeForAngular__CachedResult === undefined) {
            this.getErrorChanceInputInputTypeForAngular__CachedResult = null;
            this.getErrorChanceInputInputTypeForAngular__update();
        }
        return this.getErrorChanceInputInputTypeForAngular__CachedResult;
    }

    public getErrorChanceInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getErrorChanceInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getErrorChanceInputInputTypeForAngular__update' + this.computeHash([]), () => this.getErrorChanceInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorChanceInputInputTypeForAngular__update' + this.computeHash([]), () => this.getErrorChanceInputInputTypeForAngular__update())
        )).then(__v => this.getErrorChanceInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorChanceInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorChanceInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorChanceInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getErrorChance(__regObsToDomainObj, __regObsToStateVar), "_errorChance");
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
        this.setErrorChance(val_$);
    }

    public getShareInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "17rem";
        return val_$;
    }

    private getShareInputWidthForAngular__CachedResult: string = undefined;
    public getShareInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShareInputWidthForAngular__CachedResult === undefined) {
            this.getShareInputWidthForAngular__CachedResult = null;
            this.getShareInputWidthForAngular__update();
        }
        return this.getShareInputWidthForAngular__CachedResult;
    }

    public getShareInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getShareInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getShareInputWidthForAngular__update' + this.computeHash([]), () => this.getShareInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShareInputWidthForAngular__update' + this.computeHash([]), () => this.getShareInputWidthForAngular__update())
        )).then(__v => this.getShareInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShareInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getShareInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getShareInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Non-recoverable share of errors (%)";
        return val_$;
    }

    private getShareInputLabelTextForAngular__CachedResult: string = undefined;
    public getShareInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShareInputLabelTextForAngular__CachedResult === undefined) {
            this.getShareInputLabelTextForAngular__CachedResult = null;
            this.getShareInputLabelTextForAngular__update();
        }
        return this.getShareInputLabelTextForAngular__CachedResult;
    }

    public getShareInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getShareInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getShareInputLabelTextForAngular__update' + this.computeHash([]), () => this.getShareInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShareInputLabelTextForAngular__update' + this.computeHash([]), () => this.getShareInputLabelTextForAngular__update())
        )).then(__v => this.getShareInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShareInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getShareInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getShareInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getShareInputInputTypeForAngular__CachedResult: string = undefined;
    public getShareInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShareInputInputTypeForAngular__CachedResult === undefined) {
            this.getShareInputInputTypeForAngular__CachedResult = null;
            this.getShareInputInputTypeForAngular__update();
        }
        return this.getShareInputInputTypeForAngular__CachedResult;
    }

    public getShareInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getShareInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getShareInputInputTypeForAngular__update' + this.computeHash([]), () => this.getShareInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShareInputInputTypeForAngular__update' + this.computeHash([]), () => this.getShareInputInputTypeForAngular__update())
        )).then(__v => this.getShareInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShareInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getShareInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getShareInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getNonRecoverableShare(__regObsToDomainObj, __regObsToStateVar), "_nonRecoverableShare");
        return val_$;
    }

    private getShareInputEntryForAngular__CachedResult: string = undefined;
    public getShareInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShareInputEntryForAngular__CachedResult === undefined) {
            this.getShareInputEntryForAngular__CachedResult = null;
            this.getShareInputEntryForAngular__update();
        }
        return this.getShareInputEntryForAngular__CachedResult;
    }

    public getShareInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getShareInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getShareInputEntryForAngular__update' + this.computeHash([]), () => this.getShareInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShareInputEntryForAngular__update' + this.computeHash([]), () => this.getShareInputEntryForAngular__update())
        )).then(__v => this.getShareInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShareInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getShareInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertShareInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setShareInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertShareInputEntry(conv_val_$);
        this.setNonRecoverableShare(val_$);
    }

    public getRetriesInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "17rem";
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

    public getRetriesInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getRetriesInputInputTypeForAngular__CachedResult: string = undefined;
    public getRetriesInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRetriesInputInputTypeForAngular__CachedResult === undefined) {
            this.getRetriesInputInputTypeForAngular__CachedResult = null;
            this.getRetriesInputInputTypeForAngular__update();
        }
        return this.getRetriesInputInputTypeForAngular__CachedResult;
    }

    public getRetriesInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getRetriesInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getRetriesInputInputTypeForAngular__update' + this.computeHash([]), () => this.getRetriesInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRetriesInputInputTypeForAngular__update' + this.computeHash([]), () => this.getRetriesInputInputTypeForAngular__update())
        )).then(__v => this.getRetriesInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRetriesInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRetriesInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRetriesInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRetries(__regObsToDomainObj, __regObsToStateVar), "_retries");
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
        this.setRetries(val_$);
    }

    public getRecoveryInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "17rem";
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

    public getRecoveryInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getRecoveryInputInputTypeForAngular__CachedResult: string = undefined;
    public getRecoveryInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRecoveryInputInputTypeForAngular__CachedResult === undefined) {
            this.getRecoveryInputInputTypeForAngular__CachedResult = null;
            this.getRecoveryInputInputTypeForAngular__update();
        }
        return this.getRecoveryInputInputTypeForAngular__CachedResult;
    }

    public getRecoveryInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getRecoveryInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getRecoveryInputInputTypeForAngular__update' + this.computeHash([]), () => this.getRecoveryInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRecoveryInputInputTypeForAngular__update' + this.computeHash([]), () => this.getRecoveryInputInputTypeForAngular__update())
        )).then(__v => this.getRecoveryInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRecoveryInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRecoveryInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRecoveryInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRecoveryTime(__regObsToDomainObj, __regObsToStateVar), "_recoveryTime");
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
        this.setRecoveryTime(val_$);
    }

    public getErrorRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getErrorRowColGapForAngular__CachedResult: string = undefined;
    public getErrorRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorRowColGapForAngular__CachedResult === undefined) {
            this.getErrorRowColGapForAngular__CachedResult = null;
            this.getErrorRowColGapForAngular__update();
        }
        return this.getErrorRowColGapForAngular__CachedResult;
    }

    public getErrorRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getErrorRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getErrorRowColGapForAngular__update' + this.computeHash([]), () => this.getErrorRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorRowColGapForAngular__update' + this.computeHash([]), () => this.getErrorRowColGapForAngular__update())
        )).then(__v => this.getErrorRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getErrorRowRowGapForAngular__CachedResult: string = undefined;
    public getErrorRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorRowRowGapForAngular__CachedResult === undefined) {
            this.getErrorRowRowGapForAngular__CachedResult = null;
            this.getErrorRowRowGapForAngular__update();
        }
        return this.getErrorRowRowGapForAngular__CachedResult;
    }

    public getErrorRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getErrorRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getErrorRowRowGapForAngular__update' + this.computeHash([]), () => this.getErrorRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorRowRowGapForAngular__update' + this.computeHash([]), () => this.getErrorRowRowGapForAngular__update())
        )).then(__v => this.getErrorRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getErrorRowWrapForAngular__CachedResult: string = undefined;
    public getErrorRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorRowWrapForAngular__CachedResult === undefined) {
            this.getErrorRowWrapForAngular__CachedResult = null;
            this.getErrorRowWrapForAngular__update();
        }
        return this.getErrorRowWrapForAngular__CachedResult;
    }

    public getErrorRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getErrorRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getErrorRowWrapForAngular__update' + this.computeHash([]), () => this.getErrorRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorRowWrapForAngular__update' + this.computeHash([]), () => this.getErrorRowWrapForAngular__update())
        )).then(__v => this.getErrorRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorRowWrap(__regObsToDomainObj, __regObsToStateVar);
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

    public getRedInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "17rem";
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

    public getRedInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getRedInputInputTypeForAngular__CachedResult: string = undefined;
    public getRedInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRedInputInputTypeForAngular__CachedResult === undefined) {
            this.getRedInputInputTypeForAngular__CachedResult = null;
            this.getRedInputInputTypeForAngular__update();
        }
        return this.getRedInputInputTypeForAngular__CachedResult;
    }

    public getRedInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getRedInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getRedInputInputTypeForAngular__update' + this.computeHash([]), () => this.getRedInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRedInputInputTypeForAngular__update' + this.computeHash([]), () => this.getRedInputInputTypeForAngular__update())
        )).then(__v => this.getRedInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRedInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRedInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRedInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRedCount(__regObsToDomainObj, __regObsToStateVar), "_redCount");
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
        this.setRedCount(val_$);
    }

    public getBlueInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "17rem";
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

    public getBlueInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getBlueInputInputTypeForAngular__CachedResult: string = undefined;
    public getBlueInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBlueInputInputTypeForAngular__CachedResult === undefined) {
            this.getBlueInputInputTypeForAngular__CachedResult = null;
            this.getBlueInputInputTypeForAngular__update();
        }
        return this.getBlueInputInputTypeForAngular__CachedResult;
    }

    public getBlueInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getBlueInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getBlueInputInputTypeForAngular__update' + this.computeHash([]), () => this.getBlueInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBlueInputInputTypeForAngular__update' + this.computeHash([]), () => this.getBlueInputInputTypeForAngular__update())
        )).then(__v => this.getBlueInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBlueInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBlueInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBlueInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getBlueCount(__regObsToDomainObj, __regObsToStateVar), "_blueCount");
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
        this.setBlueCount(val_$);
    }

    public async orderOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getOrderInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "11rem";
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

    public async getOrderInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.orderOptions(__regObsToDomainObj, __regObsToStateVar)));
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
        const val_$: string = __regObsToStateVar(this.getPackageOrder(__regObsToDomainObj, __regObsToStateVar), "_packageOrder");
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
        this.setPackageOrder(val_$);
    }

    public getSeedInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "17rem";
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

    public getSeedInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Seed (0 draws one)";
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

    public getSeedInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getSeedInputInputTypeForAngular__CachedResult: string = undefined;
    public getSeedInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSeedInputInputTypeForAngular__CachedResult === undefined) {
            this.getSeedInputInputTypeForAngular__CachedResult = null;
            this.getSeedInputInputTypeForAngular__update();
        }
        return this.getSeedInputInputTypeForAngular__CachedResult;
    }

    public getSeedInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getSeedInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getSeedInputInputTypeForAngular__update' + this.computeHash([]), () => this.getSeedInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSeedInputInputTypeForAngular__update' + this.computeHash([]), () => this.getSeedInputInputTypeForAngular__update())
        )).then(__v => this.getSeedInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSeedInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSeedInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSeedInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSeed(__regObsToDomainObj, __regObsToStateVar), "_seed");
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
        this.setSeed(val_$);
    }

    public getBatchRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getBatchRowColGapForAngular__CachedResult: string = undefined;
    public getBatchRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBatchRowColGapForAngular__CachedResult === undefined) {
            this.getBatchRowColGapForAngular__CachedResult = null;
            this.getBatchRowColGapForAngular__update();
        }
        return this.getBatchRowColGapForAngular__CachedResult;
    }

    public getBatchRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getBatchRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getBatchRowColGapForAngular__update' + this.computeHash([]), () => this.getBatchRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBatchRowColGapForAngular__update' + this.computeHash([]), () => this.getBatchRowColGapForAngular__update())
        )).then(__v => this.getBatchRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBatchRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBatchRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBatchRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getBatchRowRowGapForAngular__CachedResult: string = undefined;
    public getBatchRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBatchRowRowGapForAngular__CachedResult === undefined) {
            this.getBatchRowRowGapForAngular__CachedResult = null;
            this.getBatchRowRowGapForAngular__update();
        }
        return this.getBatchRowRowGapForAngular__CachedResult;
    }

    public getBatchRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getBatchRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getBatchRowRowGapForAngular__update' + this.computeHash([]), () => this.getBatchRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBatchRowRowGapForAngular__update' + this.computeHash([]), () => this.getBatchRowRowGapForAngular__update())
        )).then(__v => this.getBatchRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBatchRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBatchRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBatchRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getBatchRowWrapForAngular__CachedResult: string = undefined;
    public getBatchRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBatchRowWrapForAngular__CachedResult === undefined) {
            this.getBatchRowWrapForAngular__CachedResult = null;
            this.getBatchRowWrapForAngular__update();
        }
        return this.getBatchRowWrapForAngular__CachedResult;
    }

    public getBatchRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getBatchRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getBatchRowWrapForAngular__update' + this.computeHash([]), () => this.getBatchRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBatchRowWrapForAngular__update' + this.computeHash([]), () => this.getBatchRowWrapForAngular__update())
        )).then(__v => this.getBatchRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBatchRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBatchRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBatchRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBatchRowHeightForAngular__CachedResult: string = undefined;
    public getBatchRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBatchRowHeightForAngular__CachedResult === undefined) {
            this.getBatchRowHeightForAngular__CachedResult = null;
            this.getBatchRowHeightForAngular__update();
        }
        return this.getBatchRowHeightForAngular__CachedResult;
    }

    public getBatchRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getBatchRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getBatchRowHeightForAngular__update' + this.computeHash([]), () => this.getBatchRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBatchRowHeightForAngular__update' + this.computeHash([]), () => this.getBatchRowHeightForAngular__update())
        )).then(__v => this.getBatchRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBatchRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBatchRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVerboseBoxLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Verbose log";
        return val_$;
    }

    private getVerboseBoxLabelTextForAngular__CachedResult: string = undefined;
    public getVerboseBoxLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerboseBoxLabelTextForAngular__CachedResult === undefined) {
            this.getVerboseBoxLabelTextForAngular__CachedResult = null;
            this.getVerboseBoxLabelTextForAngular__update();
        }
        return this.getVerboseBoxLabelTextForAngular__CachedResult;
    }

    public getVerboseBoxLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getVerboseBoxLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getVerboseBoxLabelTextForAngular__update' + this.computeHash([]), () => this.getVerboseBoxLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerboseBoxLabelTextForAngular__update' + this.computeHash([]), () => this.getVerboseBoxLabelTextForAngular__update())
        )).then(__v => this.getVerboseBoxLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVerboseBoxLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVerboseBoxLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVerboseBoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isVerboseLog(__regObsToDomainObj, __regObsToStateVar), "_verboseLog");
        return val_$;
    }

    private getVerboseBoxCheckedForAngular__CachedResult: boolean = undefined;
    public getVerboseBoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerboseBoxCheckedForAngular__CachedResult === undefined) {
            this.getVerboseBoxCheckedForAngular__CachedResult = null;
            this.getVerboseBoxCheckedForAngular__update();
        }
        return this.getVerboseBoxCheckedForAngular__CachedResult;
    }

    public getVerboseBoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getVerboseBoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getVerboseBoxCheckedForAngular__update' + this.computeHash([]), () => this.getVerboseBoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerboseBoxCheckedForAngular__update' + this.computeHash([]), () => this.getVerboseBoxCheckedForAngular__update())
        )).then(__v => this.getVerboseBoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVerboseBoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getVerboseBoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertVerboseBoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setVerboseBoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertVerboseBoxChecked(conv_val_$);
        this.setVerboseLog(val_$);
    }

    public getRunEstimateMode(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode");
        return val_$;
    }

    private getRunEstimateModeForAngular__CachedResult: string = undefined;
    public getRunEstimateModeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimateModeForAngular__CachedResult === undefined) {
            this.getRunEstimateModeForAngular__CachedResult = null;
            this.getRunEstimateModeForAngular__update();
        }
        return this.getRunEstimateModeForAngular__CachedResult;
    }

    public getRunEstimateModeForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimateModeForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimateModeForAngular__update' + this.computeHash([]), () => this.getRunEstimateModeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimateModeForAngular__update' + this.computeHash([]), () => this.getRunEstimateModeForAngular__update())
        )).then(__v => this.getRunEstimateModeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimateModeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunEstimateMode(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEstimateSortingLineChosen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isSortingLineChosen(__regObsToDomainObj, __regObsToStateVar), "_sortingLineChosen");
        return val_$;
    }

    private getRunEstimateSortingLineChosenForAngular__CachedResult: boolean = undefined;
    public getRunEstimateSortingLineChosenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimateSortingLineChosenForAngular__CachedResult === undefined) {
            this.getRunEstimateSortingLineChosenForAngular__CachedResult = null;
            this.getRunEstimateSortingLineChosenForAngular__update();
        }
        return this.getRunEstimateSortingLineChosenForAngular__CachedResult;
    }

    public getRunEstimateSortingLineChosenForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimateSortingLineChosenForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimateSortingLineChosenForAngular__update' + this.computeHash([]), () => this.getRunEstimateSortingLineChosenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimateSortingLineChosenForAngular__update' + this.computeHash([]), () => this.getRunEstimateSortingLineChosenForAngular__update())
        )).then(__v => this.getRunEstimateSortingLineChosenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimateSortingLineChosenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getRunEstimateSortingLineChosen(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEstimateVacuumGripper1Chosen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isVacuumGripper1Chosen(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper1Chosen");
        return val_$;
    }

    private getRunEstimateVacuumGripper1ChosenForAngular__CachedResult: boolean = undefined;
    public getRunEstimateVacuumGripper1ChosenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimateVacuumGripper1ChosenForAngular__CachedResult === undefined) {
            this.getRunEstimateVacuumGripper1ChosenForAngular__CachedResult = null;
            this.getRunEstimateVacuumGripper1ChosenForAngular__update();
        }
        return this.getRunEstimateVacuumGripper1ChosenForAngular__CachedResult;
    }

    public getRunEstimateVacuumGripper1ChosenForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimateVacuumGripper1ChosenForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimateVacuumGripper1ChosenForAngular__update' + this.computeHash([]), () => this.getRunEstimateVacuumGripper1ChosenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimateVacuumGripper1ChosenForAngular__update' + this.computeHash([]), () => this.getRunEstimateVacuumGripper1ChosenForAngular__update())
        )).then(__v => this.getRunEstimateVacuumGripper1ChosenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimateVacuumGripper1ChosenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getRunEstimateVacuumGripper1Chosen(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEstimateConveyorBeltChosen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isConveyorBeltChosen(__regObsToDomainObj, __regObsToStateVar), "_conveyorBeltChosen");
        return val_$;
    }

    private getRunEstimateConveyorBeltChosenForAngular__CachedResult: boolean = undefined;
    public getRunEstimateConveyorBeltChosenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimateConveyorBeltChosenForAngular__CachedResult === undefined) {
            this.getRunEstimateConveyorBeltChosenForAngular__CachedResult = null;
            this.getRunEstimateConveyorBeltChosenForAngular__update();
        }
        return this.getRunEstimateConveyorBeltChosenForAngular__CachedResult;
    }

    public getRunEstimateConveyorBeltChosenForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimateConveyorBeltChosenForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimateConveyorBeltChosenForAngular__update' + this.computeHash([]), () => this.getRunEstimateConveyorBeltChosenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimateConveyorBeltChosenForAngular__update' + this.computeHash([]), () => this.getRunEstimateConveyorBeltChosenForAngular__update())
        )).then(__v => this.getRunEstimateConveyorBeltChosenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimateConveyorBeltChosenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getRunEstimateConveyorBeltChosen(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEstimateVacuumGripper2Chosen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isVacuumGripper2Chosen(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper2Chosen");
        return val_$;
    }

    private getRunEstimateVacuumGripper2ChosenForAngular__CachedResult: boolean = undefined;
    public getRunEstimateVacuumGripper2ChosenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimateVacuumGripper2ChosenForAngular__CachedResult === undefined) {
            this.getRunEstimateVacuumGripper2ChosenForAngular__CachedResult = null;
            this.getRunEstimateVacuumGripper2ChosenForAngular__update();
        }
        return this.getRunEstimateVacuumGripper2ChosenForAngular__CachedResult;
    }

    public getRunEstimateVacuumGripper2ChosenForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimateVacuumGripper2ChosenForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimateVacuumGripper2ChosenForAngular__update' + this.computeHash([]), () => this.getRunEstimateVacuumGripper2ChosenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimateVacuumGripper2ChosenForAngular__update' + this.computeHash([]), () => this.getRunEstimateVacuumGripper2ChosenForAngular__update())
        )).then(__v => this.getRunEstimateVacuumGripper2ChosenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimateVacuumGripper2ChosenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getRunEstimateVacuumGripper2Chosen(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEstimateMultiProcessingChosen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isMultiProcessingChosen(__regObsToDomainObj, __regObsToStateVar), "_multiProcessingChosen");
        return val_$;
    }

    private getRunEstimateMultiProcessingChosenForAngular__CachedResult: boolean = undefined;
    public getRunEstimateMultiProcessingChosenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimateMultiProcessingChosenForAngular__CachedResult === undefined) {
            this.getRunEstimateMultiProcessingChosenForAngular__CachedResult = null;
            this.getRunEstimateMultiProcessingChosenForAngular__update();
        }
        return this.getRunEstimateMultiProcessingChosenForAngular__CachedResult;
    }

    public getRunEstimateMultiProcessingChosenForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimateMultiProcessingChosenForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimateMultiProcessingChosenForAngular__update' + this.computeHash([]), () => this.getRunEstimateMultiProcessingChosenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimateMultiProcessingChosenForAngular__update' + this.computeHash([]), () => this.getRunEstimateMultiProcessingChosenForAngular__update())
        )).then(__v => this.getRunEstimateMultiProcessingChosenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimateMultiProcessingChosenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getRunEstimateMultiProcessingChosen(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEstimateHighBayChosen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isHighBayChosen(__regObsToDomainObj, __regObsToStateVar), "_highBayChosen");
        return val_$;
    }

    private getRunEstimateHighBayChosenForAngular__CachedResult: boolean = undefined;
    public getRunEstimateHighBayChosenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimateHighBayChosenForAngular__CachedResult === undefined) {
            this.getRunEstimateHighBayChosenForAngular__CachedResult = null;
            this.getRunEstimateHighBayChosenForAngular__update();
        }
        return this.getRunEstimateHighBayChosenForAngular__CachedResult;
    }

    public getRunEstimateHighBayChosenForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimateHighBayChosenForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimateHighBayChosenForAngular__update' + this.computeHash([]), () => this.getRunEstimateHighBayChosenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimateHighBayChosenForAngular__update' + this.computeHash([]), () => this.getRunEstimateHighBayChosenForAngular__update())
        )).then(__v => this.getRunEstimateHighBayChosenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimateHighBayChosenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getRunEstimateHighBayChosen(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEstimateSpeed(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSpeed(__regObsToDomainObj, __regObsToStateVar), "_speed");
        return val_$;
    }

    private getRunEstimateSpeedForAngular__CachedResult: string = undefined;
    public getRunEstimateSpeedForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimateSpeedForAngular__CachedResult === undefined) {
            this.getRunEstimateSpeedForAngular__CachedResult = null;
            this.getRunEstimateSpeedForAngular__update();
        }
        return this.getRunEstimateSpeedForAngular__CachedResult;
    }

    public getRunEstimateSpeedForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimateSpeedForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimateSpeedForAngular__update' + this.computeHash([]), () => this.getRunEstimateSpeedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimateSpeedForAngular__update' + this.computeHash([]), () => this.getRunEstimateSpeedForAngular__update())
        )).then(__v => this.getRunEstimateSpeedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimateSpeedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunEstimateSpeed(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEstimatePackageOrder(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPackageOrder(__regObsToDomainObj, __regObsToStateVar), "_packageOrder");
        return val_$;
    }

    private getRunEstimatePackageOrderForAngular__CachedResult: string = undefined;
    public getRunEstimatePackageOrderForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimatePackageOrderForAngular__CachedResult === undefined) {
            this.getRunEstimatePackageOrderForAngular__CachedResult = null;
            this.getRunEstimatePackageOrderForAngular__update();
        }
        return this.getRunEstimatePackageOrderForAngular__CachedResult;
    }

    public getRunEstimatePackageOrderForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimatePackageOrderForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimatePackageOrderForAngular__update' + this.computeHash([]), () => this.getRunEstimatePackageOrderForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimatePackageOrderForAngular__update' + this.computeHash([]), () => this.getRunEstimatePackageOrderForAngular__update())
        )).then(__v => this.getRunEstimatePackageOrderForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimatePackageOrderForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunEstimatePackageOrder(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEstimateErrorChance(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getErrorChance(__regObsToDomainObj, __regObsToStateVar), "_errorChance");
        return val_$;
    }

    private getRunEstimateErrorChanceForAngular__CachedResult: string = undefined;
    public getRunEstimateErrorChanceForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimateErrorChanceForAngular__CachedResult === undefined) {
            this.getRunEstimateErrorChanceForAngular__CachedResult = null;
            this.getRunEstimateErrorChanceForAngular__update();
        }
        return this.getRunEstimateErrorChanceForAngular__CachedResult;
    }

    public getRunEstimateErrorChanceForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimateErrorChanceForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimateErrorChanceForAngular__update' + this.computeHash([]), () => this.getRunEstimateErrorChanceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimateErrorChanceForAngular__update' + this.computeHash([]), () => this.getRunEstimateErrorChanceForAngular__update())
        )).then(__v => this.getRunEstimateErrorChanceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimateErrorChanceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunEstimateErrorChance(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEstimateRecoveryTime(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRecoveryTime(__regObsToDomainObj, __regObsToStateVar), "_recoveryTime");
        return val_$;
    }

    private getRunEstimateRecoveryTimeForAngular__CachedResult: string = undefined;
    public getRunEstimateRecoveryTimeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimateRecoveryTimeForAngular__CachedResult === undefined) {
            this.getRunEstimateRecoveryTimeForAngular__CachedResult = null;
            this.getRunEstimateRecoveryTimeForAngular__update();
        }
        return this.getRunEstimateRecoveryTimeForAngular__CachedResult;
    }

    public getRunEstimateRecoveryTimeForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimateRecoveryTimeForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimateRecoveryTimeForAngular__update' + this.computeHash([]), () => this.getRunEstimateRecoveryTimeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimateRecoveryTimeForAngular__update' + this.computeHash([]), () => this.getRunEstimateRecoveryTimeForAngular__update())
        )).then(__v => this.getRunEstimateRecoveryTimeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimateRecoveryTimeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunEstimateRecoveryTime(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEstimateRedCount(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRedCount(__regObsToDomainObj, __regObsToStateVar), "_redCount");
        return val_$;
    }

    private getRunEstimateRedCountForAngular__CachedResult: string = undefined;
    public getRunEstimateRedCountForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimateRedCountForAngular__CachedResult === undefined) {
            this.getRunEstimateRedCountForAngular__CachedResult = null;
            this.getRunEstimateRedCountForAngular__update();
        }
        return this.getRunEstimateRedCountForAngular__CachedResult;
    }

    public getRunEstimateRedCountForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimateRedCountForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimateRedCountForAngular__update' + this.computeHash([]), () => this.getRunEstimateRedCountForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimateRedCountForAngular__update' + this.computeHash([]), () => this.getRunEstimateRedCountForAngular__update())
        )).then(__v => this.getRunEstimateRedCountForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimateRedCountForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunEstimateRedCount(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunEstimateBlueCount(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getBlueCount(__regObsToDomainObj, __regObsToStateVar), "_blueCount");
        return val_$;
    }

    private getRunEstimateBlueCountForAngular__CachedResult: string = undefined;
    public getRunEstimateBlueCountForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunEstimateBlueCountForAngular__CachedResult === undefined) {
            this.getRunEstimateBlueCountForAngular__CachedResult = null;
            this.getRunEstimateBlueCountForAngular__update();
        }
        return this.getRunEstimateBlueCountForAngular__CachedResult;
    }

    public getRunEstimateBlueCountForAngular__update(): void {
        
        Promise.resolve(this.getRunEstimateBlueCountForAngular(
            this.createDomainObserverRegisterFunction('getRunEstimateBlueCountForAngular__update' + this.computeHash([]), () => this.getRunEstimateBlueCountForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunEstimateBlueCountForAngular__update' + this.computeHash([]), () => this.getRunEstimateBlueCountForAngular__update())
        )).then(__v => this.getRunEstimateBlueCountForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunEstimateBlueCountForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunEstimateBlueCount(__regObsToDomainObj, __regObsToStateVar);
    }

    public hasProblem(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getProblemTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getProblem(__regObsToDomainObj, __regObsToStateVar), "_problem");
        return val_$;
    }

    private getProblemTextValueForAngular__CachedResult: string = undefined;
    public getProblemTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemTextValueForAngular__CachedResult === undefined) {
            this.getProblemTextValueForAngular__CachedResult = null;
            this.getProblemTextValueForAngular__update();
        }
        return this.getProblemTextValueForAngular__CachedResult;
    }

    public getProblemTextValueForAngular__update(): void {
        
        Promise.resolve(this.getProblemTextValueForAngular(
            this.createDomainObserverRegisterFunction('getProblemTextValueForAngular__update' + this.computeHash([]), () => this.getProblemTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProblemTextValueForAngular__update' + this.computeHash([]), () => this.getProblemTextValueForAngular__update())
        )).then(__v => this.getProblemTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProblemTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProblemTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getProblemTextHeightForAngular__CachedResult: string = undefined;
    public getProblemTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemTextHeightForAngular__CachedResult === undefined) {
            this.getProblemTextHeightForAngular__CachedResult = null;
            this.getProblemTextHeightForAngular__update();
        }
        return this.getProblemTextHeightForAngular__CachedResult;
    }

    public getProblemTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getProblemTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getProblemTextHeightForAngular__update' + this.computeHash([]), () => this.getProblemTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProblemTextHeightForAngular__update' + this.computeHash([]), () => this.getProblemTextHeightForAngular__update())
        )).then(__v => this.getProblemTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProblemTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasProblem(__regObsToStateVar(this.getProblem(__regObsToDomainObj, __regObsToStateVar), "_problem"), __regObsToDomainObj, __regObsToStateVar);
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

    public async startButtonLeftClick(event_$: void) {
        if (await this.startRun() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.startRun()));
        }
    }

    public getFormBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getFormBodyRowGapForAngular__CachedResult: string = undefined;
    public getFormBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormBodyRowGapForAngular__CachedResult === undefined) {
            this.getFormBodyRowGapForAngular__CachedResult = null;
            this.getFormBodyRowGapForAngular__update();
        }
        return this.getFormBodyRowGapForAngular__CachedResult;
    }

    public getFormBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getFormBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getFormBodyRowGapForAngular__update' + this.computeHash([]), () => this.getFormBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormBodyRowGapForAngular__update' + this.computeHash([]), () => this.getFormBodyRowGapForAngular__update())
        )).then(__v => this.getFormBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFormBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getFormBodyHeightForAngular__CachedResult: string = undefined;
    public getFormBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormBodyHeightForAngular__CachedResult === undefined) {
            this.getFormBodyHeightForAngular__CachedResult = null;
            this.getFormBodyHeightForAngular__update();
        }
        return this.getFormBodyHeightForAngular__CachedResult;
    }

    public getFormBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getFormBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getFormBodyHeightForAngular__update' + this.computeHash([]), () => this.getFormBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormBodyHeightForAngular__update' + this.computeHash([]), () => this.getFormBodyHeightForAngular__update())
        )).then(__v => this.getFormBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFormCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "New run";
        return val_$;
    }

    private getFormCardTitleForAngular__CachedResult: string = undefined;
    public getFormCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormCardTitleForAngular__CachedResult === undefined) {
            this.getFormCardTitleForAngular__CachedResult = null;
            this.getFormCardTitleForAngular__update();
        }
        return this.getFormCardTitleForAngular__CachedResult;
    }

    public getFormCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getFormCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getFormCardTitleForAngular__update' + this.computeHash([]), () => this.getFormCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormCardTitleForAngular__update' + this.computeHash([]), () => this.getFormCardTitleForAngular__update())
        )).then(__v => this.getFormCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    initProblem() {
        if (!this._problemSetExternally){
            this.setProblem("");
        }
    }

    initVerboseLog() {
        if (!this._verboseLogSetExternally){
            this.setVerboseLog(false);
        }
        this.initProblem();
    }

    initSeed() {
        if (!this._seedSetExternally){
            this.setSeed("0");
        }
        this.initVerboseLog();
    }

    initPackageOrder() {
        if (!this._packageOrderSetExternally){
            this.setPackageOrder("COLOR_SORTED");
        }
        this.initSeed();
    }

    initBlueCount() {
        if (!this._blueCountSetExternally){
            this.setBlueCount("1");
        }
        this.initPackageOrder();
    }

    initRedCount() {
        if (!this._redCountSetExternally){
            this.setRedCount("1");
        }
        this.initBlueCount();
    }

    initRecoveryTime() {
        if (!this._recoveryTimeSetExternally){
            this.setRecoveryTime("10");
        }
        this.initRedCount();
    }

    initRetries() {
        if (!this._retriesSetExternally){
            this.setRetries("2");
        }
        this.initRecoveryTime();
    }

    initNonRecoverableShare() {
        if (!this._nonRecoverableShareSetExternally){
            this.setNonRecoverableShare("0");
        }
        this.initRetries();
    }

    initErrorChance() {
        if (!this._errorChanceSetExternally){
            this.setErrorChance("0");
        }
        this.initNonRecoverableShare();
    }

    initHighBayChosen() {
        if (!this._highBayChosenSetExternally){
            this.setHighBayChosen(false);
        }
        this.initErrorChance();
    }

    initMultiProcessingChosen() {
        if (!this._multiProcessingChosenSetExternally){
            this.setMultiProcessingChosen(false);
        }
        this.initHighBayChosen();
    }

    initVacuumGripper2Chosen() {
        if (!this._vacuumGripper2ChosenSetExternally){
            this.setVacuumGripper2Chosen(false);
        }
        this.initMultiProcessingChosen();
    }

    initConveyorBeltChosen() {
        if (!this._conveyorBeltChosenSetExternally){
            this.setConveyorBeltChosen(false);
        }
        this.initVacuumGripper2Chosen();
    }

    initVacuumGripper1Chosen() {
        if (!this._vacuumGripper1ChosenSetExternally){
            this.setVacuumGripper1Chosen(false);
        }
        this.initConveyorBeltChosen();
    }

    initSortingLineChosen() {
        if (!this._sortingLineChosenSetExternally){
            this.setSortingLineChosen(false);
        }
        this.initVacuumGripper1Chosen();
    }

    initMode() {
        if (!this._modeSetExternally){
            this.setMode("partial");
        }
        this.initSortingLineChosen();
    }

    initSpeed() {
        if (!this._speedSetExternally){
            this.setSpeed("1");
        }
        this.initMode();
    }

    initSimulationName() {
        if (!this._simulationNameSetExternally){
            this.setSimulationName("");
        }
        this.initSpeed();
    }

    async initSimulations() {
        if (!this._simulationsSetExternally){
            this.setSimulationsInternal((await GemListUtil.toArraySync((await DtpsManager.getSimulationList()))));
        }
        this.initSimulationName();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSimulations();
    }

    public destroy() {
    }
}
NewRunFormTOP["__class"] = "gui.simulation.NewRunFormTOP";



