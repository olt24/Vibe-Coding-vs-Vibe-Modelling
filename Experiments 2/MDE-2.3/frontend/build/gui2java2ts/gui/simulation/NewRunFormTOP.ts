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

    /*private*/ _runName: string;

    _runNameSetExternally: boolean;

    /*private*/ _speed: string;

    _speedSetExternally: boolean;

    /*private*/ _mode: string;

    _modeSetExternally: boolean;

    /*private*/ _useSortingLine: boolean;

    _useSortingLineSetExternally: boolean;

    /*private*/ _useGripper1: boolean;

    _useGripper1SetExternally: boolean;

    /*private*/ _useConveyorBelt: boolean;

    _useConveyorBeltSetExternally: boolean;

    /*private*/ _useGripper2: boolean;

    _useGripper2SetExternally: boolean;

    /*private*/ _useMultiProcessing: boolean;

    _useMultiProcessingSetExternally: boolean;

    /*private*/ _useHighBay: boolean;

    _useHighBaySetExternally: boolean;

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

    /*private*/ _formMessage: string;

    _formMessageSetExternally: boolean;

    public constructor() {
        if (this._simulations === undefined) { this._simulations = null; }
        this._simulationsSetExternally = false;
        if (this._runName === undefined) { this._runName = null; }
        this._runNameSetExternally = false;
        if (this._speed === undefined) { this._speed = null; }
        this._speedSetExternally = false;
        if (this._mode === undefined) { this._mode = null; }
        this._modeSetExternally = false;
        if (this._useSortingLine === undefined) { this._useSortingLine = null; }
        this._useSortingLineSetExternally = false;
        if (this._useGripper1 === undefined) { this._useGripper1 = null; }
        this._useGripper1SetExternally = false;
        if (this._useConveyorBelt === undefined) { this._useConveyorBelt = null; }
        this._useConveyorBeltSetExternally = false;
        if (this._useGripper2 === undefined) { this._useGripper2 = null; }
        this._useGripper2SetExternally = false;
        if (this._useMultiProcessing === undefined) { this._useMultiProcessing = null; }
        this._useMultiProcessingSetExternally = false;
        if (this._useHighBay === undefined) { this._useHighBay = null; }
        this._useHighBaySetExternally = false;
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
        if (this._formMessage === undefined) { this._formMessage = null; }
        this._formMessageSetExternally = false;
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

    public setSimulations(val: Array<Simulation>) {
        this._simulationsSetExternally = true;
        this._simulations = val;
        this.notifySimulationsObservers();
    }

    setSimulationsInternal(val: Array<Simulation>) {
        this._simulations = val;
    }

    public getRunName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._runName;
    }

    private getRunNameForAngular__CachedResult: string = undefined;
    public getRunNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunNameForAngular__CachedResult === undefined) {
            this.getRunNameForAngular__CachedResult = null;
            this.getRunNameForAngular__update();
        }
        return this.getRunNameForAngular__CachedResult;
    }

    public getRunNameForAngular__update(): void {
        
        Promise.resolve(this.getRunNameForAngular(
            this.createDomainObserverRegisterFunction('getRunNameForAngular__update' + this.computeHash([]), () => this.getRunNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunNameForAngular__update' + this.computeHash([]), () => this.getRunNameForAngular__update())
        )).then(__v => this.getRunNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getRunName(__regObsToDomainObj, __regObsToStateVar), "_runName");
    }

    public notifyRunNameObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_runName", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getRunNameForAngular__update();
    }

    public setRunName(val: string) {
        this._runNameSetExternally = true;
        this._runName = val;
        this.notifyRunNameObservers();
    }

    setRunNameInternal(val: string) {
        this._runName = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_useSortingLine", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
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

    public isUseGripper1(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._useGripper1;
    }

    private isUseGripper1ForAngular__CachedResult: boolean = undefined;
    public isUseGripper1ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isUseGripper1ForAngular__CachedResult === undefined) {
            this.isUseGripper1ForAngular__CachedResult = null;
            this.isUseGripper1ForAngular__update();
        }
        return this.isUseGripper1ForAngular__CachedResult;
    }

    public isUseGripper1ForAngular__update(): void {
        
        Promise.resolve(this.isUseGripper1ForAngular(
            this.createDomainObserverRegisterFunction('isUseGripper1ForAngular__update' + this.computeHash([]), () => this.isUseGripper1ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isUseGripper1ForAngular__update' + this.computeHash([]), () => this.isUseGripper1ForAngular__update())
        )).then(__v => this.isUseGripper1ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isUseGripper1ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isUseGripper1(__regObsToDomainObj, __regObsToStateVar), "_useGripper1");
    }

    public notifyUseGripper1Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_useGripper1", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.isUseGripper1ForAngular__update();
    }

    public setUseGripper1(val: boolean) {
        this._useGripper1SetExternally = true;
        this._useGripper1 = val;
        this.notifyUseGripper1Observers();
    }

    setUseGripper1Internal(val: boolean) {
        this._useGripper1 = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_useConveyorBelt", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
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

    public isUseGripper2(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._useGripper2;
    }

    private isUseGripper2ForAngular__CachedResult: boolean = undefined;
    public isUseGripper2ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isUseGripper2ForAngular__CachedResult === undefined) {
            this.isUseGripper2ForAngular__CachedResult = null;
            this.isUseGripper2ForAngular__update();
        }
        return this.isUseGripper2ForAngular__CachedResult;
    }

    public isUseGripper2ForAngular__update(): void {
        
        Promise.resolve(this.isUseGripper2ForAngular(
            this.createDomainObserverRegisterFunction('isUseGripper2ForAngular__update' + this.computeHash([]), () => this.isUseGripper2ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isUseGripper2ForAngular__update' + this.computeHash([]), () => this.isUseGripper2ForAngular__update())
        )).then(__v => this.isUseGripper2ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isUseGripper2ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isUseGripper2(__regObsToDomainObj, __regObsToStateVar), "_useGripper2");
    }

    public notifyUseGripper2Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_useGripper2", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.isUseGripper2ForAngular__update();
    }

    public setUseGripper2(val: boolean) {
        this._useGripper2SetExternally = true;
        this._useGripper2 = val;
        this.notifyUseGripper2Observers();
    }

    setUseGripper2Internal(val: boolean) {
        this._useGripper2 = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_useMultiProcessing", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_useHighBay", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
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

    public getFormMessage(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._formMessage;
    }

    private getFormMessageForAngular__CachedResult: string = undefined;
    public getFormMessageForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormMessageForAngular__CachedResult === undefined) {
            this.getFormMessageForAngular__CachedResult = null;
            this.getFormMessageForAngular__update();
        }
        return this.getFormMessageForAngular__CachedResult;
    }

    public getFormMessageForAngular__update(): void {
        
        Promise.resolve(this.getFormMessageForAngular(
            this.createDomainObserverRegisterFunction('getFormMessageForAngular__update' + this.computeHash([]), () => this.getFormMessageForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormMessageForAngular__update' + this.computeHash([]), () => this.getFormMessageForAngular__update())
        )).then(__v => this.getFormMessageForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormMessageForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getFormMessage(__regObsToDomainObj, __regObsToStateVar), "_formMessage");
    }

    public notifyFormMessageObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_formMessage", "gui.simulation.NewRunForm" + this.uniqueIdentifier);
        this.getFormMessageForAngular__update();
    }

    public setFormMessage(val: string) {
        this._formMessageSetExternally = true;
        this._formMessage = val;
        this.notifyFormMessageObservers();
    }

    setFormMessageInternal(val: string) {
        this._formMessage = val;
    }

    public getFormTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "New run";
        return val_$;
    }

    private getFormTitleValueForAngular__CachedResult: string = undefined;
    public getFormTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormTitleValueForAngular__CachedResult === undefined) {
            this.getFormTitleValueForAngular__CachedResult = null;
            this.getFormTitleValueForAngular__update();
        }
        return this.getFormTitleValueForAngular__CachedResult;
    }

    public getFormTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getFormTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getFormTitleValueForAngular__update' + this.computeHash([]), () => this.getFormTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormTitleValueForAngular__update' + this.computeHash([]), () => this.getFormTitleValueForAngular__update())
        )).then(__v => this.getFormTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNameFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Name";
        return val_$;
    }

    private getNameFieldLabelTextForAngular__CachedResult: string = undefined;
    public getNameFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameFieldLabelTextForAngular__CachedResult === undefined) {
            this.getNameFieldLabelTextForAngular__CachedResult = null;
            this.getNameFieldLabelTextForAngular__update();
        }
        return this.getNameFieldLabelTextForAngular__CachedResult;
    }

    public getNameFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getNameFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getNameFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getNameFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getNameFieldLabelTextForAngular__update())
        )).then(__v => this.getNameFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNameFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRunName(__regObsToDomainObj, __regObsToStateVar), "_runName");
        return val_$;
    }

    private getNameFieldEntryForAngular__CachedResult: string = undefined;
    public getNameFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameFieldEntryForAngular__CachedResult === undefined) {
            this.getNameFieldEntryForAngular__CachedResult = null;
            this.getNameFieldEntryForAngular__update();
        }
        return this.getNameFieldEntryForAngular__CachedResult;
    }

    public getNameFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getNameFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getNameFieldEntryForAngular__update' + this.computeHash([]), () => this.getNameFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameFieldEntryForAngular__update' + this.computeHash([]), () => this.getNameFieldEntryForAngular__update())
        )).then(__v => this.getNameFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertNameFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setNameFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertNameFieldEntry(conv_val_$);
        this.setRunName(val_$);
    }

    public getNameFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "20ch";
        return val_$;
    }

    private getNameFieldWidthForAngular__CachedResult: string = undefined;
    public getNameFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameFieldWidthForAngular__CachedResult === undefined) {
            this.getNameFieldWidthForAngular__CachedResult = null;
            this.getNameFieldWidthForAngular__update();
        }
        return this.getNameFieldWidthForAngular__CachedResult;
    }

    public getNameFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getNameFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getNameFieldWidthForAngular__update' + this.computeHash([]), () => this.getNameFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameFieldWidthForAngular__update' + this.computeHash([]), () => this.getNameFieldWidthForAngular__update())
        )).then(__v => this.getNameFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSpeedOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getSpeedFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Speed modifier";
        return val_$;
    }

    private getSpeedFieldLabelTextForAngular__CachedResult: string = undefined;
    public getSpeedFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedFieldLabelTextForAngular__CachedResult === undefined) {
            this.getSpeedFieldLabelTextForAngular__CachedResult = null;
            this.getSpeedFieldLabelTextForAngular__update();
        }
        return this.getSpeedFieldLabelTextForAngular__CachedResult;
    }

    public getSpeedFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getSpeedFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getSpeedFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getSpeedFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getSpeedFieldLabelTextForAngular__update())
        )).then(__v => this.getSpeedFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSpeedFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSpeedFieldOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getSpeedOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSpeedFieldOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getSpeedFieldOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedFieldOptionsForAngular__CachedResult === undefined) {
            this.getSpeedFieldOptionsForAngular__CachedResult = null;
            this.getSpeedFieldOptionsForAngular__update();
        }
        return this.getSpeedFieldOptionsForAngular__CachedResult;
    }

    public getSpeedFieldOptionsForAngular__update(): void {
        
        Promise.resolve(this.getSpeedFieldOptionsForAngular(
            this.createDomainObserverRegisterFunction('getSpeedFieldOptionsForAngular__update' + this.computeHash([]), () => this.getSpeedFieldOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedFieldOptionsForAngular__update' + this.computeHash([]), () => this.getSpeedFieldOptionsForAngular__update())
        )).then(__v => this.getSpeedFieldOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSpeedFieldOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSpeedFieldOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSpeedFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSpeed(__regObsToDomainObj, __regObsToStateVar), "_speed");
        return val_$;
    }

    private getSpeedFieldEntryForAngular__CachedResult: string = undefined;
    public getSpeedFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedFieldEntryForAngular__CachedResult === undefined) {
            this.getSpeedFieldEntryForAngular__CachedResult = null;
            this.getSpeedFieldEntryForAngular__update();
        }
        return this.getSpeedFieldEntryForAngular__CachedResult;
    }

    public getSpeedFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getSpeedFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getSpeedFieldEntryForAngular__update' + this.computeHash([]), () => this.getSpeedFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedFieldEntryForAngular__update' + this.computeHash([]), () => this.getSpeedFieldEntryForAngular__update())
        )).then(__v => this.getSpeedFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSpeedFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSpeedFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSpeedFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSpeedFieldEntry(conv_val_$);
        this.setSpeed(val_$);
    }

    public getSpeedFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16ch";
        return val_$;
    }

    private getSpeedFieldWidthForAngular__CachedResult: string = undefined;
    public getSpeedFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedFieldWidthForAngular__CachedResult === undefined) {
            this.getSpeedFieldWidthForAngular__CachedResult = null;
            this.getSpeedFieldWidthForAngular__update();
        }
        return this.getSpeedFieldWidthForAngular__CachedResult;
    }

    public getSpeedFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getSpeedFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getSpeedFieldWidthForAngular__update' + this.computeHash([]), () => this.getSpeedFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedFieldWidthForAngular__update' + this.computeHash([]), () => this.getSpeedFieldWidthForAngular__update())
        )).then(__v => this.getSpeedFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSpeedFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getOrderOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getOrderFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Order";
        return val_$;
    }

    private getOrderFieldLabelTextForAngular__CachedResult: string = undefined;
    public getOrderFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOrderFieldLabelTextForAngular__CachedResult === undefined) {
            this.getOrderFieldLabelTextForAngular__CachedResult = null;
            this.getOrderFieldLabelTextForAngular__update();
        }
        return this.getOrderFieldLabelTextForAngular__CachedResult;
    }

    public getOrderFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getOrderFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getOrderFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getOrderFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOrderFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getOrderFieldLabelTextForAngular__update())
        )).then(__v => this.getOrderFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOrderFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOrderFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getOrderFieldOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getOrderOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getOrderFieldOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getOrderFieldOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOrderFieldOptionsForAngular__CachedResult === undefined) {
            this.getOrderFieldOptionsForAngular__CachedResult = null;
            this.getOrderFieldOptionsForAngular__update();
        }
        return this.getOrderFieldOptionsForAngular__CachedResult;
    }

    public getOrderFieldOptionsForAngular__update(): void {
        
        Promise.resolve(this.getOrderFieldOptionsForAngular(
            this.createDomainObserverRegisterFunction('getOrderFieldOptionsForAngular__update' + this.computeHash([]), () => this.getOrderFieldOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOrderFieldOptionsForAngular__update' + this.computeHash([]), () => this.getOrderFieldOptionsForAngular__update())
        )).then(__v => this.getOrderFieldOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getOrderFieldOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getOrderFieldOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getOrderFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPackageOrder(__regObsToDomainObj, __regObsToStateVar), "_packageOrder");
        return val_$;
    }

    private getOrderFieldEntryForAngular__CachedResult: string = undefined;
    public getOrderFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOrderFieldEntryForAngular__CachedResult === undefined) {
            this.getOrderFieldEntryForAngular__CachedResult = null;
            this.getOrderFieldEntryForAngular__update();
        }
        return this.getOrderFieldEntryForAngular__CachedResult;
    }

    public getOrderFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getOrderFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getOrderFieldEntryForAngular__update' + this.computeHash([]), () => this.getOrderFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOrderFieldEntryForAngular__update' + this.computeHash([]), () => this.getOrderFieldEntryForAngular__update())
        )).then(__v => this.getOrderFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOrderFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOrderFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertOrderFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setOrderFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertOrderFieldEntry(conv_val_$);
        this.setPackageOrder(val_$);
    }

    public getOrderFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "22ch";
        return val_$;
    }

    private getOrderFieldWidthForAngular__CachedResult: string = undefined;
    public getOrderFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOrderFieldWidthForAngular__CachedResult === undefined) {
            this.getOrderFieldWidthForAngular__CachedResult = null;
            this.getOrderFieldWidthForAngular__update();
        }
        return this.getOrderFieldWidthForAngular__CachedResult;
    }

    public getOrderFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getOrderFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getOrderFieldWidthForAngular__update' + this.computeHash([]), () => this.getOrderFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOrderFieldWidthForAngular__update' + this.computeHash([]), () => this.getOrderFieldWidthForAngular__update())
        )).then(__v => this.getOrderFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOrderFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOrderFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRedFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Red workpieces";
        return val_$;
    }

    private getRedFieldLabelTextForAngular__CachedResult: string = undefined;
    public getRedFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRedFieldLabelTextForAngular__CachedResult === undefined) {
            this.getRedFieldLabelTextForAngular__CachedResult = null;
            this.getRedFieldLabelTextForAngular__update();
        }
        return this.getRedFieldLabelTextForAngular__CachedResult;
    }

    public getRedFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getRedFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getRedFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getRedFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRedFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getRedFieldLabelTextForAngular__update())
        )).then(__v => this.getRedFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRedFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRedFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRedFieldInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getRedFieldInputTypeForAngular__CachedResult: string = undefined;
    public getRedFieldInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRedFieldInputTypeForAngular__CachedResult === undefined) {
            this.getRedFieldInputTypeForAngular__CachedResult = null;
            this.getRedFieldInputTypeForAngular__update();
        }
        return this.getRedFieldInputTypeForAngular__CachedResult;
    }

    public getRedFieldInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getRedFieldInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getRedFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getRedFieldInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRedFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getRedFieldInputTypeForAngular__update())
        )).then(__v => this.getRedFieldInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRedFieldInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRedFieldInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRedFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRedCount(__regObsToDomainObj, __regObsToStateVar), "_redCount");
        return val_$;
    }

    private getRedFieldEntryForAngular__CachedResult: string = undefined;
    public getRedFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRedFieldEntryForAngular__CachedResult === undefined) {
            this.getRedFieldEntryForAngular__CachedResult = null;
            this.getRedFieldEntryForAngular__update();
        }
        return this.getRedFieldEntryForAngular__CachedResult;
    }

    public getRedFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getRedFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getRedFieldEntryForAngular__update' + this.computeHash([]), () => this.getRedFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRedFieldEntryForAngular__update' + this.computeHash([]), () => this.getRedFieldEntryForAngular__update())
        )).then(__v => this.getRedFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRedFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRedFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertRedFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setRedFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertRedFieldEntry(conv_val_$);
        this.setRedCount(val_$);
    }

    public getRedFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16ch";
        return val_$;
    }

    private getRedFieldWidthForAngular__CachedResult: string = undefined;
    public getRedFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRedFieldWidthForAngular__CachedResult === undefined) {
            this.getRedFieldWidthForAngular__CachedResult = null;
            this.getRedFieldWidthForAngular__update();
        }
        return this.getRedFieldWidthForAngular__CachedResult;
    }

    public getRedFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getRedFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getRedFieldWidthForAngular__update' + this.computeHash([]), () => this.getRedFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRedFieldWidthForAngular__update' + this.computeHash([]), () => this.getRedFieldWidthForAngular__update())
        )).then(__v => this.getRedFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRedFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRedFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBlueFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Blue workpieces";
        return val_$;
    }

    private getBlueFieldLabelTextForAngular__CachedResult: string = undefined;
    public getBlueFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBlueFieldLabelTextForAngular__CachedResult === undefined) {
            this.getBlueFieldLabelTextForAngular__CachedResult = null;
            this.getBlueFieldLabelTextForAngular__update();
        }
        return this.getBlueFieldLabelTextForAngular__CachedResult;
    }

    public getBlueFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getBlueFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getBlueFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getBlueFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBlueFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getBlueFieldLabelTextForAngular__update())
        )).then(__v => this.getBlueFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBlueFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBlueFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBlueFieldInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getBlueFieldInputTypeForAngular__CachedResult: string = undefined;
    public getBlueFieldInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBlueFieldInputTypeForAngular__CachedResult === undefined) {
            this.getBlueFieldInputTypeForAngular__CachedResult = null;
            this.getBlueFieldInputTypeForAngular__update();
        }
        return this.getBlueFieldInputTypeForAngular__CachedResult;
    }

    public getBlueFieldInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getBlueFieldInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getBlueFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getBlueFieldInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBlueFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getBlueFieldInputTypeForAngular__update())
        )).then(__v => this.getBlueFieldInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBlueFieldInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBlueFieldInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBlueFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getBlueCount(__regObsToDomainObj, __regObsToStateVar), "_blueCount");
        return val_$;
    }

    private getBlueFieldEntryForAngular__CachedResult: string = undefined;
    public getBlueFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBlueFieldEntryForAngular__CachedResult === undefined) {
            this.getBlueFieldEntryForAngular__CachedResult = null;
            this.getBlueFieldEntryForAngular__update();
        }
        return this.getBlueFieldEntryForAngular__CachedResult;
    }

    public getBlueFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getBlueFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getBlueFieldEntryForAngular__update' + this.computeHash([]), () => this.getBlueFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBlueFieldEntryForAngular__update' + this.computeHash([]), () => this.getBlueFieldEntryForAngular__update())
        )).then(__v => this.getBlueFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBlueFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBlueFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertBlueFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setBlueFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertBlueFieldEntry(conv_val_$);
        this.setBlueCount(val_$);
    }

    public getBlueFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16ch";
        return val_$;
    }

    private getBlueFieldWidthForAngular__CachedResult: string = undefined;
    public getBlueFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBlueFieldWidthForAngular__CachedResult === undefined) {
            this.getBlueFieldWidthForAngular__CachedResult = null;
            this.getBlueFieldWidthForAngular__update();
        }
        return this.getBlueFieldWidthForAngular__CachedResult;
    }

    public getBlueFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getBlueFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getBlueFieldWidthForAngular__update' + this.computeHash([]), () => this.getBlueFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBlueFieldWidthForAngular__update' + this.computeHash([]), () => this.getBlueFieldWidthForAngular__update())
        )).then(__v => this.getBlueFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBlueFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBlueFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunFieldsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunFieldsHeightForAngular__CachedResult: string = undefined;
    public getRunFieldsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunFieldsHeightForAngular__CachedResult === undefined) {
            this.getRunFieldsHeightForAngular__CachedResult = null;
            this.getRunFieldsHeightForAngular__update();
        }
        return this.getRunFieldsHeightForAngular__CachedResult;
    }

    public getRunFieldsHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunFieldsHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunFieldsHeightForAngular__update' + this.computeHash([]), () => this.getRunFieldsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunFieldsHeightForAngular__update' + this.computeHash([]), () => this.getRunFieldsHeightForAngular__update())
        )).then(__v => this.getRunFieldsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunFieldsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunFieldsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunFieldsWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getRunFieldsWrapForAngular__CachedResult: string = undefined;
    public getRunFieldsWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunFieldsWrapForAngular__CachedResult === undefined) {
            this.getRunFieldsWrapForAngular__CachedResult = null;
            this.getRunFieldsWrapForAngular__update();
        }
        return this.getRunFieldsWrapForAngular__CachedResult;
    }

    public getRunFieldsWrapForAngular__update(): void {
        
        Promise.resolve(this.getRunFieldsWrapForAngular(
            this.createDomainObserverRegisterFunction('getRunFieldsWrapForAngular__update' + this.computeHash([]), () => this.getRunFieldsWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunFieldsWrapForAngular__update' + this.computeHash([]), () => this.getRunFieldsWrapForAngular__update())
        )).then(__v => this.getRunFieldsWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunFieldsWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunFieldsWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunFieldsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getRunFieldsColGapForAngular__CachedResult: string = undefined;
    public getRunFieldsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunFieldsColGapForAngular__CachedResult === undefined) {
            this.getRunFieldsColGapForAngular__CachedResult = null;
            this.getRunFieldsColGapForAngular__update();
        }
        return this.getRunFieldsColGapForAngular__CachedResult;
    }

    public getRunFieldsColGapForAngular__update(): void {
        
        Promise.resolve(this.getRunFieldsColGapForAngular(
            this.createDomainObserverRegisterFunction('getRunFieldsColGapForAngular__update' + this.computeHash([]), () => this.getRunFieldsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunFieldsColGapForAngular__update' + this.computeHash([]), () => this.getRunFieldsColGapForAngular__update())
        )).then(__v => this.getRunFieldsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunFieldsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunFieldsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunFieldsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.75rem";
        return val_$;
    }

    private getRunFieldsRowGapForAngular__CachedResult: string = undefined;
    public getRunFieldsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunFieldsRowGapForAngular__CachedResult === undefined) {
            this.getRunFieldsRowGapForAngular__CachedResult = null;
            this.getRunFieldsRowGapForAngular__update();
        }
        return this.getRunFieldsRowGapForAngular__CachedResult;
    }

    public getRunFieldsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRunFieldsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRunFieldsRowGapForAngular__update' + this.computeHash([]), () => this.getRunFieldsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunFieldsRowGapForAngular__update' + this.computeHash([]), () => this.getRunFieldsRowGapForAngular__update())
        )).then(__v => this.getRunFieldsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunFieldsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunFieldsRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorChanceFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Error chance per transition (%)";
        return val_$;
    }

    private getErrorChanceFieldLabelTextForAngular__CachedResult: string = undefined;
    public getErrorChanceFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorChanceFieldLabelTextForAngular__CachedResult === undefined) {
            this.getErrorChanceFieldLabelTextForAngular__CachedResult = null;
            this.getErrorChanceFieldLabelTextForAngular__update();
        }
        return this.getErrorChanceFieldLabelTextForAngular__CachedResult;
    }

    public getErrorChanceFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getErrorChanceFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getErrorChanceFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getErrorChanceFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorChanceFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getErrorChanceFieldLabelTextForAngular__update())
        )).then(__v => this.getErrorChanceFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorChanceFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorChanceFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorChanceFieldInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getErrorChanceFieldInputTypeForAngular__CachedResult: string = undefined;
    public getErrorChanceFieldInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorChanceFieldInputTypeForAngular__CachedResult === undefined) {
            this.getErrorChanceFieldInputTypeForAngular__CachedResult = null;
            this.getErrorChanceFieldInputTypeForAngular__update();
        }
        return this.getErrorChanceFieldInputTypeForAngular__CachedResult;
    }

    public getErrorChanceFieldInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getErrorChanceFieldInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getErrorChanceFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getErrorChanceFieldInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorChanceFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getErrorChanceFieldInputTypeForAngular__update())
        )).then(__v => this.getErrorChanceFieldInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorChanceFieldInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorChanceFieldInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorChanceFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getErrorChance(__regObsToDomainObj, __regObsToStateVar), "_errorChance");
        return val_$;
    }

    private getErrorChanceFieldEntryForAngular__CachedResult: string = undefined;
    public getErrorChanceFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorChanceFieldEntryForAngular__CachedResult === undefined) {
            this.getErrorChanceFieldEntryForAngular__CachedResult = null;
            this.getErrorChanceFieldEntryForAngular__update();
        }
        return this.getErrorChanceFieldEntryForAngular__CachedResult;
    }

    public getErrorChanceFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getErrorChanceFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getErrorChanceFieldEntryForAngular__update' + this.computeHash([]), () => this.getErrorChanceFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorChanceFieldEntryForAngular__update' + this.computeHash([]), () => this.getErrorChanceFieldEntryForAngular__update())
        )).then(__v => this.getErrorChanceFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorChanceFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorChanceFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertErrorChanceFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setErrorChanceFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertErrorChanceFieldEntry(conv_val_$);
        this.setErrorChance(val_$);
    }

    public getErrorChanceFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "30ch";
        return val_$;
    }

    private getErrorChanceFieldWidthForAngular__CachedResult: string = undefined;
    public getErrorChanceFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorChanceFieldWidthForAngular__CachedResult === undefined) {
            this.getErrorChanceFieldWidthForAngular__CachedResult = null;
            this.getErrorChanceFieldWidthForAngular__update();
        }
        return this.getErrorChanceFieldWidthForAngular__CachedResult;
    }

    public getErrorChanceFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getErrorChanceFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getErrorChanceFieldWidthForAngular__update' + this.computeHash([]), () => this.getErrorChanceFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorChanceFieldWidthForAngular__update' + this.computeHash([]), () => this.getErrorChanceFieldWidthForAngular__update())
        )).then(__v => this.getErrorChanceFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorChanceFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorChanceFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getShareFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Non-recoverable share of errors (%)";
        return val_$;
    }

    private getShareFieldLabelTextForAngular__CachedResult: string = undefined;
    public getShareFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShareFieldLabelTextForAngular__CachedResult === undefined) {
            this.getShareFieldLabelTextForAngular__CachedResult = null;
            this.getShareFieldLabelTextForAngular__update();
        }
        return this.getShareFieldLabelTextForAngular__CachedResult;
    }

    public getShareFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getShareFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getShareFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getShareFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShareFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getShareFieldLabelTextForAngular__update())
        )).then(__v => this.getShareFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShareFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getShareFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getShareFieldInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getShareFieldInputTypeForAngular__CachedResult: string = undefined;
    public getShareFieldInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShareFieldInputTypeForAngular__CachedResult === undefined) {
            this.getShareFieldInputTypeForAngular__CachedResult = null;
            this.getShareFieldInputTypeForAngular__update();
        }
        return this.getShareFieldInputTypeForAngular__CachedResult;
    }

    public getShareFieldInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getShareFieldInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getShareFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getShareFieldInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShareFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getShareFieldInputTypeForAngular__update())
        )).then(__v => this.getShareFieldInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShareFieldInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getShareFieldInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getShareFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getNonRecoverableShare(__regObsToDomainObj, __regObsToStateVar), "_nonRecoverableShare");
        return val_$;
    }

    private getShareFieldEntryForAngular__CachedResult: string = undefined;
    public getShareFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShareFieldEntryForAngular__CachedResult === undefined) {
            this.getShareFieldEntryForAngular__CachedResult = null;
            this.getShareFieldEntryForAngular__update();
        }
        return this.getShareFieldEntryForAngular__CachedResult;
    }

    public getShareFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getShareFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getShareFieldEntryForAngular__update' + this.computeHash([]), () => this.getShareFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShareFieldEntryForAngular__update' + this.computeHash([]), () => this.getShareFieldEntryForAngular__update())
        )).then(__v => this.getShareFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShareFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getShareFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertShareFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setShareFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertShareFieldEntry(conv_val_$);
        this.setNonRecoverableShare(val_$);
    }

    public getShareFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "34ch";
        return val_$;
    }

    private getShareFieldWidthForAngular__CachedResult: string = undefined;
    public getShareFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShareFieldWidthForAngular__CachedResult === undefined) {
            this.getShareFieldWidthForAngular__CachedResult = null;
            this.getShareFieldWidthForAngular__update();
        }
        return this.getShareFieldWidthForAngular__CachedResult;
    }

    public getShareFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getShareFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getShareFieldWidthForAngular__update' + this.computeHash([]), () => this.getShareFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShareFieldWidthForAngular__update' + this.computeHash([]), () => this.getShareFieldWidthForAngular__update())
        )).then(__v => this.getShareFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShareFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getShareFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRetriesFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Retries per workpiece";
        return val_$;
    }

    private getRetriesFieldLabelTextForAngular__CachedResult: string = undefined;
    public getRetriesFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRetriesFieldLabelTextForAngular__CachedResult === undefined) {
            this.getRetriesFieldLabelTextForAngular__CachedResult = null;
            this.getRetriesFieldLabelTextForAngular__update();
        }
        return this.getRetriesFieldLabelTextForAngular__CachedResult;
    }

    public getRetriesFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getRetriesFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getRetriesFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getRetriesFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRetriesFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getRetriesFieldLabelTextForAngular__update())
        )).then(__v => this.getRetriesFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRetriesFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRetriesFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRetriesFieldInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getRetriesFieldInputTypeForAngular__CachedResult: string = undefined;
    public getRetriesFieldInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRetriesFieldInputTypeForAngular__CachedResult === undefined) {
            this.getRetriesFieldInputTypeForAngular__CachedResult = null;
            this.getRetriesFieldInputTypeForAngular__update();
        }
        return this.getRetriesFieldInputTypeForAngular__CachedResult;
    }

    public getRetriesFieldInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getRetriesFieldInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getRetriesFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getRetriesFieldInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRetriesFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getRetriesFieldInputTypeForAngular__update())
        )).then(__v => this.getRetriesFieldInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRetriesFieldInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRetriesFieldInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRetriesFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRetries(__regObsToDomainObj, __regObsToStateVar), "_retries");
        return val_$;
    }

    private getRetriesFieldEntryForAngular__CachedResult: string = undefined;
    public getRetriesFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRetriesFieldEntryForAngular__CachedResult === undefined) {
            this.getRetriesFieldEntryForAngular__CachedResult = null;
            this.getRetriesFieldEntryForAngular__update();
        }
        return this.getRetriesFieldEntryForAngular__CachedResult;
    }

    public getRetriesFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getRetriesFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getRetriesFieldEntryForAngular__update' + this.computeHash([]), () => this.getRetriesFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRetriesFieldEntryForAngular__update' + this.computeHash([]), () => this.getRetriesFieldEntryForAngular__update())
        )).then(__v => this.getRetriesFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRetriesFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRetriesFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertRetriesFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setRetriesFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertRetriesFieldEntry(conv_val_$);
        this.setRetries(val_$);
    }

    public getRetriesFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "22ch";
        return val_$;
    }

    private getRetriesFieldWidthForAngular__CachedResult: string = undefined;
    public getRetriesFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRetriesFieldWidthForAngular__CachedResult === undefined) {
            this.getRetriesFieldWidthForAngular__CachedResult = null;
            this.getRetriesFieldWidthForAngular__update();
        }
        return this.getRetriesFieldWidthForAngular__CachedResult;
    }

    public getRetriesFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getRetriesFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getRetriesFieldWidthForAngular__update' + this.computeHash([]), () => this.getRetriesFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRetriesFieldWidthForAngular__update' + this.computeHash([]), () => this.getRetriesFieldWidthForAngular__update())
        )).then(__v => this.getRetriesFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRetriesFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRetriesFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRecoveryFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Recovery time (s)";
        return val_$;
    }

    private getRecoveryFieldLabelTextForAngular__CachedResult: string = undefined;
    public getRecoveryFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRecoveryFieldLabelTextForAngular__CachedResult === undefined) {
            this.getRecoveryFieldLabelTextForAngular__CachedResult = null;
            this.getRecoveryFieldLabelTextForAngular__update();
        }
        return this.getRecoveryFieldLabelTextForAngular__CachedResult;
    }

    public getRecoveryFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getRecoveryFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getRecoveryFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getRecoveryFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRecoveryFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getRecoveryFieldLabelTextForAngular__update())
        )).then(__v => this.getRecoveryFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRecoveryFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRecoveryFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRecoveryFieldInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getRecoveryFieldInputTypeForAngular__CachedResult: string = undefined;
    public getRecoveryFieldInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRecoveryFieldInputTypeForAngular__CachedResult === undefined) {
            this.getRecoveryFieldInputTypeForAngular__CachedResult = null;
            this.getRecoveryFieldInputTypeForAngular__update();
        }
        return this.getRecoveryFieldInputTypeForAngular__CachedResult;
    }

    public getRecoveryFieldInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getRecoveryFieldInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getRecoveryFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getRecoveryFieldInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRecoveryFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getRecoveryFieldInputTypeForAngular__update())
        )).then(__v => this.getRecoveryFieldInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRecoveryFieldInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRecoveryFieldInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRecoveryFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRecoveryTime(__regObsToDomainObj, __regObsToStateVar), "_recoveryTime");
        return val_$;
    }

    private getRecoveryFieldEntryForAngular__CachedResult: string = undefined;
    public getRecoveryFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRecoveryFieldEntryForAngular__CachedResult === undefined) {
            this.getRecoveryFieldEntryForAngular__CachedResult = null;
            this.getRecoveryFieldEntryForAngular__update();
        }
        return this.getRecoveryFieldEntryForAngular__CachedResult;
    }

    public getRecoveryFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getRecoveryFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getRecoveryFieldEntryForAngular__update' + this.computeHash([]), () => this.getRecoveryFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRecoveryFieldEntryForAngular__update' + this.computeHash([]), () => this.getRecoveryFieldEntryForAngular__update())
        )).then(__v => this.getRecoveryFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRecoveryFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRecoveryFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertRecoveryFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setRecoveryFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertRecoveryFieldEntry(conv_val_$);
        this.setRecoveryTime(val_$);
    }

    public getRecoveryFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18ch";
        return val_$;
    }

    private getRecoveryFieldWidthForAngular__CachedResult: string = undefined;
    public getRecoveryFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRecoveryFieldWidthForAngular__CachedResult === undefined) {
            this.getRecoveryFieldWidthForAngular__CachedResult = null;
            this.getRecoveryFieldWidthForAngular__update();
        }
        return this.getRecoveryFieldWidthForAngular__CachedResult;
    }

    public getRecoveryFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getRecoveryFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getRecoveryFieldWidthForAngular__update' + this.computeHash([]), () => this.getRecoveryFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRecoveryFieldWidthForAngular__update' + this.computeHash([]), () => this.getRecoveryFieldWidthForAngular__update())
        )).then(__v => this.getRecoveryFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRecoveryFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRecoveryFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSeedFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Seed (0 draws a new one)";
        return val_$;
    }

    private getSeedFieldLabelTextForAngular__CachedResult: string = undefined;
    public getSeedFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSeedFieldLabelTextForAngular__CachedResult === undefined) {
            this.getSeedFieldLabelTextForAngular__CachedResult = null;
            this.getSeedFieldLabelTextForAngular__update();
        }
        return this.getSeedFieldLabelTextForAngular__CachedResult;
    }

    public getSeedFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getSeedFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getSeedFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getSeedFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSeedFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getSeedFieldLabelTextForAngular__update())
        )).then(__v => this.getSeedFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSeedFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSeedFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSeedFieldInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getSeedFieldInputTypeForAngular__CachedResult: string = undefined;
    public getSeedFieldInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSeedFieldInputTypeForAngular__CachedResult === undefined) {
            this.getSeedFieldInputTypeForAngular__CachedResult = null;
            this.getSeedFieldInputTypeForAngular__update();
        }
        return this.getSeedFieldInputTypeForAngular__CachedResult;
    }

    public getSeedFieldInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getSeedFieldInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getSeedFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getSeedFieldInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSeedFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getSeedFieldInputTypeForAngular__update())
        )).then(__v => this.getSeedFieldInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSeedFieldInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSeedFieldInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSeedFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSeed(__regObsToDomainObj, __regObsToStateVar), "_seed");
        return val_$;
    }

    private getSeedFieldEntryForAngular__CachedResult: string = undefined;
    public getSeedFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSeedFieldEntryForAngular__CachedResult === undefined) {
            this.getSeedFieldEntryForAngular__CachedResult = null;
            this.getSeedFieldEntryForAngular__update();
        }
        return this.getSeedFieldEntryForAngular__CachedResult;
    }

    public getSeedFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getSeedFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getSeedFieldEntryForAngular__update' + this.computeHash([]), () => this.getSeedFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSeedFieldEntryForAngular__update' + this.computeHash([]), () => this.getSeedFieldEntryForAngular__update())
        )).then(__v => this.getSeedFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSeedFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSeedFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSeedFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSeedFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSeedFieldEntry(conv_val_$);
        this.setSeed(val_$);
    }

    public getSeedFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "24ch";
        return val_$;
    }

    private getSeedFieldWidthForAngular__CachedResult: string = undefined;
    public getSeedFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSeedFieldWidthForAngular__CachedResult === undefined) {
            this.getSeedFieldWidthForAngular__CachedResult = null;
            this.getSeedFieldWidthForAngular__update();
        }
        return this.getSeedFieldWidthForAngular__CachedResult;
    }

    public getSeedFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getSeedFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getSeedFieldWidthForAngular__update' + this.computeHash([]), () => this.getSeedFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSeedFieldWidthForAngular__update' + this.computeHash([]), () => this.getSeedFieldWidthForAngular__update())
        )).then(__v => this.getSeedFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSeedFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSeedFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorFieldsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getErrorFieldsHeightForAngular__CachedResult: string = undefined;
    public getErrorFieldsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorFieldsHeightForAngular__CachedResult === undefined) {
            this.getErrorFieldsHeightForAngular__CachedResult = null;
            this.getErrorFieldsHeightForAngular__update();
        }
        return this.getErrorFieldsHeightForAngular__CachedResult;
    }

    public getErrorFieldsHeightForAngular__update(): void {
        
        Promise.resolve(this.getErrorFieldsHeightForAngular(
            this.createDomainObserverRegisterFunction('getErrorFieldsHeightForAngular__update' + this.computeHash([]), () => this.getErrorFieldsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorFieldsHeightForAngular__update' + this.computeHash([]), () => this.getErrorFieldsHeightForAngular__update())
        )).then(__v => this.getErrorFieldsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorFieldsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorFieldsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorFieldsWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getErrorFieldsWrapForAngular__CachedResult: string = undefined;
    public getErrorFieldsWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorFieldsWrapForAngular__CachedResult === undefined) {
            this.getErrorFieldsWrapForAngular__CachedResult = null;
            this.getErrorFieldsWrapForAngular__update();
        }
        return this.getErrorFieldsWrapForAngular__CachedResult;
    }

    public getErrorFieldsWrapForAngular__update(): void {
        
        Promise.resolve(this.getErrorFieldsWrapForAngular(
            this.createDomainObserverRegisterFunction('getErrorFieldsWrapForAngular__update' + this.computeHash([]), () => this.getErrorFieldsWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorFieldsWrapForAngular__update' + this.computeHash([]), () => this.getErrorFieldsWrapForAngular__update())
        )).then(__v => this.getErrorFieldsWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorFieldsWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorFieldsWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorFieldsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getErrorFieldsColGapForAngular__CachedResult: string = undefined;
    public getErrorFieldsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorFieldsColGapForAngular__CachedResult === undefined) {
            this.getErrorFieldsColGapForAngular__CachedResult = null;
            this.getErrorFieldsColGapForAngular__update();
        }
        return this.getErrorFieldsColGapForAngular__CachedResult;
    }

    public getErrorFieldsColGapForAngular__update(): void {
        
        Promise.resolve(this.getErrorFieldsColGapForAngular(
            this.createDomainObserverRegisterFunction('getErrorFieldsColGapForAngular__update' + this.computeHash([]), () => this.getErrorFieldsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorFieldsColGapForAngular__update' + this.computeHash([]), () => this.getErrorFieldsColGapForAngular__update())
        )).then(__v => this.getErrorFieldsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorFieldsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorFieldsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorFieldsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.75rem";
        return val_$;
    }

    private getErrorFieldsRowGapForAngular__CachedResult: string = undefined;
    public getErrorFieldsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorFieldsRowGapForAngular__CachedResult === undefined) {
            this.getErrorFieldsRowGapForAngular__CachedResult = null;
            this.getErrorFieldsRowGapForAngular__update();
        }
        return this.getErrorFieldsRowGapForAngular__CachedResult;
    }

    public getErrorFieldsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getErrorFieldsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getErrorFieldsRowGapForAngular__update' + this.computeHash([]), () => this.getErrorFieldsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorFieldsRowGapForAngular__update' + this.computeHash([]), () => this.getErrorFieldsRowGapForAngular__update())
        )).then(__v => this.getErrorFieldsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorFieldsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorFieldsRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFullModeLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Full run";
        return val_$;
    }

    private getFullModeLabelTextForAngular__CachedResult: string = undefined;
    public getFullModeLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFullModeLabelTextForAngular__CachedResult === undefined) {
            this.getFullModeLabelTextForAngular__CachedResult = null;
            this.getFullModeLabelTextForAngular__update();
        }
        return this.getFullModeLabelTextForAngular__CachedResult;
    }

    public getFullModeLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getFullModeLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getFullModeLabelTextForAngular__update' + this.computeHash([]), () => this.getFullModeLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFullModeLabelTextForAngular__update' + this.computeHash([]), () => this.getFullModeLabelTextForAngular__update())
        )).then(__v => this.getFullModeLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFullModeLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFullModeLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFullModeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "full";
        return val_$;
    }

    private getFullModeValueForAngular__CachedResult: string = undefined;
    public getFullModeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFullModeValueForAngular__CachedResult === undefined) {
            this.getFullModeValueForAngular__CachedResult = null;
            this.getFullModeValueForAngular__update();
        }
        return this.getFullModeValueForAngular__CachedResult;
    }

    public getFullModeValueForAngular__update(): void {
        
        Promise.resolve(this.getFullModeValueForAngular(
            this.createDomainObserverRegisterFunction('getFullModeValueForAngular__update' + this.computeHash([]), () => this.getFullModeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFullModeValueForAngular__update' + this.computeHash([]), () => this.getFullModeValueForAngular__update())
        )).then(__v => this.getFullModeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFullModeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFullModeValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFullModeSelectedValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode");
        return val_$;
    }

    private getFullModeSelectedValueForAngular__CachedResult: string = undefined;
    public getFullModeSelectedValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFullModeSelectedValueForAngular__CachedResult === undefined) {
            this.getFullModeSelectedValueForAngular__CachedResult = null;
            this.getFullModeSelectedValueForAngular__update();
        }
        return this.getFullModeSelectedValueForAngular__CachedResult;
    }

    public getFullModeSelectedValueForAngular__update(): void {
        
        Promise.resolve(this.getFullModeSelectedValueForAngular(
            this.createDomainObserverRegisterFunction('getFullModeSelectedValueForAngular__update' + this.computeHash([]), () => this.getFullModeSelectedValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFullModeSelectedValueForAngular__update' + this.computeHash([]), () => this.getFullModeSelectedValueForAngular__update())
        )).then(__v => this.getFullModeSelectedValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFullModeSelectedValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFullModeSelectedValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFullModeSelectedValue(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFullModeSelectedValue(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFullModeSelectedValue(conv_val_$);
        this.setMode(val_$);
    }

    public getFullModeGroup(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "runMode";
        return val_$;
    }

    private getFullModeGroupForAngular__CachedResult: string = undefined;
    public getFullModeGroupForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFullModeGroupForAngular__CachedResult === undefined) {
            this.getFullModeGroupForAngular__CachedResult = null;
            this.getFullModeGroupForAngular__update();
        }
        return this.getFullModeGroupForAngular__CachedResult;
    }

    public getFullModeGroupForAngular__update(): void {
        
        Promise.resolve(this.getFullModeGroupForAngular(
            this.createDomainObserverRegisterFunction('getFullModeGroupForAngular__update' + this.computeHash([]), () => this.getFullModeGroupForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFullModeGroupForAngular__update' + this.computeHash([]), () => this.getFullModeGroupForAngular__update())
        )).then(__v => this.getFullModeGroupForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFullModeGroupForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFullModeGroup(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPartialModeLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Partial run";
        return val_$;
    }

    private getPartialModeLabelTextForAngular__CachedResult: string = undefined;
    public getPartialModeLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPartialModeLabelTextForAngular__CachedResult === undefined) {
            this.getPartialModeLabelTextForAngular__CachedResult = null;
            this.getPartialModeLabelTextForAngular__update();
        }
        return this.getPartialModeLabelTextForAngular__CachedResult;
    }

    public getPartialModeLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getPartialModeLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getPartialModeLabelTextForAngular__update' + this.computeHash([]), () => this.getPartialModeLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPartialModeLabelTextForAngular__update' + this.computeHash([]), () => this.getPartialModeLabelTextForAngular__update())
        )).then(__v => this.getPartialModeLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPartialModeLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPartialModeLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPartialModeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "partial";
        return val_$;
    }

    private getPartialModeValueForAngular__CachedResult: string = undefined;
    public getPartialModeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPartialModeValueForAngular__CachedResult === undefined) {
            this.getPartialModeValueForAngular__CachedResult = null;
            this.getPartialModeValueForAngular__update();
        }
        return this.getPartialModeValueForAngular__CachedResult;
    }

    public getPartialModeValueForAngular__update(): void {
        
        Promise.resolve(this.getPartialModeValueForAngular(
            this.createDomainObserverRegisterFunction('getPartialModeValueForAngular__update' + this.computeHash([]), () => this.getPartialModeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPartialModeValueForAngular__update' + this.computeHash([]), () => this.getPartialModeValueForAngular__update())
        )).then(__v => this.getPartialModeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPartialModeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPartialModeValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPartialModeSelectedValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode");
        return val_$;
    }

    private getPartialModeSelectedValueForAngular__CachedResult: string = undefined;
    public getPartialModeSelectedValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPartialModeSelectedValueForAngular__CachedResult === undefined) {
            this.getPartialModeSelectedValueForAngular__CachedResult = null;
            this.getPartialModeSelectedValueForAngular__update();
        }
        return this.getPartialModeSelectedValueForAngular__CachedResult;
    }

    public getPartialModeSelectedValueForAngular__update(): void {
        
        Promise.resolve(this.getPartialModeSelectedValueForAngular(
            this.createDomainObserverRegisterFunction('getPartialModeSelectedValueForAngular__update' + this.computeHash([]), () => this.getPartialModeSelectedValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPartialModeSelectedValueForAngular__update' + this.computeHash([]), () => this.getPartialModeSelectedValueForAngular__update())
        )).then(__v => this.getPartialModeSelectedValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPartialModeSelectedValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPartialModeSelectedValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertPartialModeSelectedValue(conv_val_$: string): string {
        return conv_val_$;
    }

    public setPartialModeSelectedValue(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertPartialModeSelectedValue(conv_val_$);
        this.setMode(val_$);
    }

    public getPartialModeGroup(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "runMode";
        return val_$;
    }

    private getPartialModeGroupForAngular__CachedResult: string = undefined;
    public getPartialModeGroupForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPartialModeGroupForAngular__CachedResult === undefined) {
            this.getPartialModeGroupForAngular__CachedResult = null;
            this.getPartialModeGroupForAngular__update();
        }
        return this.getPartialModeGroupForAngular__CachedResult;
    }

    public getPartialModeGroupForAngular__update(): void {
        
        Promise.resolve(this.getPartialModeGroupForAngular(
            this.createDomainObserverRegisterFunction('getPartialModeGroupForAngular__update' + this.computeHash([]), () => this.getPartialModeGroupForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPartialModeGroupForAngular__update' + this.computeHash([]), () => this.getPartialModeGroupForAngular__update())
        )).then(__v => this.getPartialModeGroupForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPartialModeGroupForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPartialModeGroup(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVerboseFieldId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "verboseField";
        return val_$;
    }

    private getVerboseFieldIdForAngular__CachedResult: string = undefined;
    public getVerboseFieldIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerboseFieldIdForAngular__CachedResult === undefined) {
            this.getVerboseFieldIdForAngular__CachedResult = null;
            this.getVerboseFieldIdForAngular__update();
        }
        return this.getVerboseFieldIdForAngular__CachedResult;
    }

    public getVerboseFieldIdForAngular__update(): void {
        
        Promise.resolve(this.getVerboseFieldIdForAngular(
            this.createDomainObserverRegisterFunction('getVerboseFieldIdForAngular__update' + this.computeHash([]), () => this.getVerboseFieldIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerboseFieldIdForAngular__update' + this.computeHash([]), () => this.getVerboseFieldIdForAngular__update())
        )).then(__v => this.getVerboseFieldIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVerboseFieldIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVerboseFieldId(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVerboseFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Verbose log";
        return val_$;
    }

    private getVerboseFieldLabelTextForAngular__CachedResult: string = undefined;
    public getVerboseFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerboseFieldLabelTextForAngular__CachedResult === undefined) {
            this.getVerboseFieldLabelTextForAngular__CachedResult = null;
            this.getVerboseFieldLabelTextForAngular__update();
        }
        return this.getVerboseFieldLabelTextForAngular__CachedResult;
    }

    public getVerboseFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getVerboseFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getVerboseFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getVerboseFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerboseFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getVerboseFieldLabelTextForAngular__update())
        )).then(__v => this.getVerboseFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVerboseFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVerboseFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVerboseFieldChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isVerboseLog(__regObsToDomainObj, __regObsToStateVar), "_verboseLog");
        return val_$;
    }

    private getVerboseFieldCheckedForAngular__CachedResult: boolean = undefined;
    public getVerboseFieldCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerboseFieldCheckedForAngular__CachedResult === undefined) {
            this.getVerboseFieldCheckedForAngular__CachedResult = null;
            this.getVerboseFieldCheckedForAngular__update();
        }
        return this.getVerboseFieldCheckedForAngular__CachedResult;
    }

    public getVerboseFieldCheckedForAngular__update(): void {
        
        Promise.resolve(this.getVerboseFieldCheckedForAngular(
            this.createDomainObserverRegisterFunction('getVerboseFieldCheckedForAngular__update' + this.computeHash([]), () => this.getVerboseFieldCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerboseFieldCheckedForAngular__update' + this.computeHash([]), () => this.getVerboseFieldCheckedForAngular__update())
        )).then(__v => this.getVerboseFieldCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVerboseFieldCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getVerboseFieldChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertVerboseFieldChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setVerboseFieldChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertVerboseFieldChecked(conv_val_$);
        this.setVerboseLog(val_$);
    }

    public getModeFieldsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getModeFieldsHeightForAngular__CachedResult: string = undefined;
    public getModeFieldsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeFieldsHeightForAngular__CachedResult === undefined) {
            this.getModeFieldsHeightForAngular__CachedResult = null;
            this.getModeFieldsHeightForAngular__update();
        }
        return this.getModeFieldsHeightForAngular__CachedResult;
    }

    public getModeFieldsHeightForAngular__update(): void {
        
        Promise.resolve(this.getModeFieldsHeightForAngular(
            this.createDomainObserverRegisterFunction('getModeFieldsHeightForAngular__update' + this.computeHash([]), () => this.getModeFieldsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeFieldsHeightForAngular__update' + this.computeHash([]), () => this.getModeFieldsHeightForAngular__update())
        )).then(__v => this.getModeFieldsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeFieldsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeFieldsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getModeFieldsWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getModeFieldsWrapForAngular__CachedResult: string = undefined;
    public getModeFieldsWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeFieldsWrapForAngular__CachedResult === undefined) {
            this.getModeFieldsWrapForAngular__CachedResult = null;
            this.getModeFieldsWrapForAngular__update();
        }
        return this.getModeFieldsWrapForAngular__CachedResult;
    }

    public getModeFieldsWrapForAngular__update(): void {
        
        Promise.resolve(this.getModeFieldsWrapForAngular(
            this.createDomainObserverRegisterFunction('getModeFieldsWrapForAngular__update' + this.computeHash([]), () => this.getModeFieldsWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeFieldsWrapForAngular__update' + this.computeHash([]), () => this.getModeFieldsWrapForAngular__update())
        )).then(__v => this.getModeFieldsWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeFieldsWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeFieldsWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getModeFieldsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getModeFieldsColGapForAngular__CachedResult: string = undefined;
    public getModeFieldsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeFieldsColGapForAngular__CachedResult === undefined) {
            this.getModeFieldsColGapForAngular__CachedResult = null;
            this.getModeFieldsColGapForAngular__update();
        }
        return this.getModeFieldsColGapForAngular__CachedResult;
    }

    public getModeFieldsColGapForAngular__update(): void {
        
        Promise.resolve(this.getModeFieldsColGapForAngular(
            this.createDomainObserverRegisterFunction('getModeFieldsColGapForAngular__update' + this.computeHash([]), () => this.getModeFieldsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeFieldsColGapForAngular__update' + this.computeHash([]), () => this.getModeFieldsColGapForAngular__update())
        )).then(__v => this.getModeFieldsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeFieldsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeFieldsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public isPartial(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getSortingLineSlotId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "sortingLineSlot";
        return val_$;
    }

    private getSortingLineSlotIdForAngular__CachedResult: string = undefined;
    public getSortingLineSlotIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineSlotIdForAngular__CachedResult === undefined) {
            this.getSortingLineSlotIdForAngular__CachedResult = null;
            this.getSortingLineSlotIdForAngular__update();
        }
        return this.getSortingLineSlotIdForAngular__CachedResult;
    }

    public getSortingLineSlotIdForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineSlotIdForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineSlotIdForAngular__update' + this.computeHash([]), () => this.getSortingLineSlotIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineSlotIdForAngular__update' + this.computeHash([]), () => this.getSortingLineSlotIdForAngular__update())
        )).then(__v => this.getSortingLineSlotIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineSlotIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineSlotId(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLineSlotLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "sortingLine";
        return val_$;
    }

    private getSortingLineSlotLabelTextForAngular__CachedResult: string = undefined;
    public getSortingLineSlotLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineSlotLabelTextForAngular__CachedResult === undefined) {
            this.getSortingLineSlotLabelTextForAngular__CachedResult = null;
            this.getSortingLineSlotLabelTextForAngular__update();
        }
        return this.getSortingLineSlotLabelTextForAngular__CachedResult;
    }

    public getSortingLineSlotLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineSlotLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineSlotLabelTextForAngular__update' + this.computeHash([]), () => this.getSortingLineSlotLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineSlotLabelTextForAngular__update' + this.computeHash([]), () => this.getSortingLineSlotLabelTextForAngular__update())
        )).then(__v => this.getSortingLineSlotLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineSlotLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineSlotLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLineSlotChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isUseSortingLine(__regObsToDomainObj, __regObsToStateVar), "_useSortingLine");
        return val_$;
    }

    private getSortingLineSlotCheckedForAngular__CachedResult: boolean = undefined;
    public getSortingLineSlotCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineSlotCheckedForAngular__CachedResult === undefined) {
            this.getSortingLineSlotCheckedForAngular__CachedResult = null;
            this.getSortingLineSlotCheckedForAngular__update();
        }
        return this.getSortingLineSlotCheckedForAngular__CachedResult;
    }

    public getSortingLineSlotCheckedForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineSlotCheckedForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineSlotCheckedForAngular__update' + this.computeHash([]), () => this.getSortingLineSlotCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineSlotCheckedForAngular__update' + this.computeHash([]), () => this.getSortingLineSlotCheckedForAngular__update())
        )).then(__v => this.getSortingLineSlotCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineSlotCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getSortingLineSlotChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSortingLineSlotChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setSortingLineSlotChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertSortingLineSlotChecked(conv_val_$);
        this.setUseSortingLine(val_$);
    }

    public getGripper1SlotId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "gripper1Slot";
        return val_$;
    }

    private getGripper1SlotIdForAngular__CachedResult: string = undefined;
    public getGripper1SlotIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1SlotIdForAngular__CachedResult === undefined) {
            this.getGripper1SlotIdForAngular__CachedResult = null;
            this.getGripper1SlotIdForAngular__update();
        }
        return this.getGripper1SlotIdForAngular__CachedResult;
    }

    public getGripper1SlotIdForAngular__update(): void {
        
        Promise.resolve(this.getGripper1SlotIdForAngular(
            this.createDomainObserverRegisterFunction('getGripper1SlotIdForAngular__update' + this.computeHash([]), () => this.getGripper1SlotIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1SlotIdForAngular__update' + this.computeHash([]), () => this.getGripper1SlotIdForAngular__update())
        )).then(__v => this.getGripper1SlotIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper1SlotIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper1SlotId(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper1SlotLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "vacuumGripper-1";
        return val_$;
    }

    private getGripper1SlotLabelTextForAngular__CachedResult: string = undefined;
    public getGripper1SlotLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1SlotLabelTextForAngular__CachedResult === undefined) {
            this.getGripper1SlotLabelTextForAngular__CachedResult = null;
            this.getGripper1SlotLabelTextForAngular__update();
        }
        return this.getGripper1SlotLabelTextForAngular__CachedResult;
    }

    public getGripper1SlotLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getGripper1SlotLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getGripper1SlotLabelTextForAngular__update' + this.computeHash([]), () => this.getGripper1SlotLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1SlotLabelTextForAngular__update' + this.computeHash([]), () => this.getGripper1SlotLabelTextForAngular__update())
        )).then(__v => this.getGripper1SlotLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper1SlotLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper1SlotLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper1SlotChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isUseGripper1(__regObsToDomainObj, __regObsToStateVar), "_useGripper1");
        return val_$;
    }

    private getGripper1SlotCheckedForAngular__CachedResult: boolean = undefined;
    public getGripper1SlotCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1SlotCheckedForAngular__CachedResult === undefined) {
            this.getGripper1SlotCheckedForAngular__CachedResult = null;
            this.getGripper1SlotCheckedForAngular__update();
        }
        return this.getGripper1SlotCheckedForAngular__CachedResult;
    }

    public getGripper1SlotCheckedForAngular__update(): void {
        
        Promise.resolve(this.getGripper1SlotCheckedForAngular(
            this.createDomainObserverRegisterFunction('getGripper1SlotCheckedForAngular__update' + this.computeHash([]), () => this.getGripper1SlotCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1SlotCheckedForAngular__update' + this.computeHash([]), () => this.getGripper1SlotCheckedForAngular__update())
        )).then(__v => this.getGripper1SlotCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper1SlotCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGripper1SlotChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertGripper1SlotChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setGripper1SlotChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertGripper1SlotChecked(conv_val_$);
        this.setUseGripper1(val_$);
    }

    public getConveyorBeltSlotId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "conveyorBeltSlot";
        return val_$;
    }

    private getConveyorBeltSlotIdForAngular__CachedResult: string = undefined;
    public getConveyorBeltSlotIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltSlotIdForAngular__CachedResult === undefined) {
            this.getConveyorBeltSlotIdForAngular__CachedResult = null;
            this.getConveyorBeltSlotIdForAngular__update();
        }
        return this.getConveyorBeltSlotIdForAngular__CachedResult;
    }

    public getConveyorBeltSlotIdForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltSlotIdForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltSlotIdForAngular__update' + this.computeHash([]), () => this.getConveyorBeltSlotIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltSlotIdForAngular__update' + this.computeHash([]), () => this.getConveyorBeltSlotIdForAngular__update())
        )).then(__v => this.getConveyorBeltSlotIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBeltSlotIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBeltSlotId(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBeltSlotLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "conveyorBelt";
        return val_$;
    }

    private getConveyorBeltSlotLabelTextForAngular__CachedResult: string = undefined;
    public getConveyorBeltSlotLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltSlotLabelTextForAngular__CachedResult === undefined) {
            this.getConveyorBeltSlotLabelTextForAngular__CachedResult = null;
            this.getConveyorBeltSlotLabelTextForAngular__update();
        }
        return this.getConveyorBeltSlotLabelTextForAngular__CachedResult;
    }

    public getConveyorBeltSlotLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltSlotLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltSlotLabelTextForAngular__update' + this.computeHash([]), () => this.getConveyorBeltSlotLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltSlotLabelTextForAngular__update' + this.computeHash([]), () => this.getConveyorBeltSlotLabelTextForAngular__update())
        )).then(__v => this.getConveyorBeltSlotLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBeltSlotLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBeltSlotLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBeltSlotChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isUseConveyorBelt(__regObsToDomainObj, __regObsToStateVar), "_useConveyorBelt");
        return val_$;
    }

    private getConveyorBeltSlotCheckedForAngular__CachedResult: boolean = undefined;
    public getConveyorBeltSlotCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltSlotCheckedForAngular__CachedResult === undefined) {
            this.getConveyorBeltSlotCheckedForAngular__CachedResult = null;
            this.getConveyorBeltSlotCheckedForAngular__update();
        }
        return this.getConveyorBeltSlotCheckedForAngular__CachedResult;
    }

    public getConveyorBeltSlotCheckedForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltSlotCheckedForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltSlotCheckedForAngular__update' + this.computeHash([]), () => this.getConveyorBeltSlotCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltSlotCheckedForAngular__update' + this.computeHash([]), () => this.getConveyorBeltSlotCheckedForAngular__update())
        )).then(__v => this.getConveyorBeltSlotCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBeltSlotCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getConveyorBeltSlotChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertConveyorBeltSlotChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setConveyorBeltSlotChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertConveyorBeltSlotChecked(conv_val_$);
        this.setUseConveyorBelt(val_$);
    }

    public getGripper2SlotId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "gripper2Slot";
        return val_$;
    }

    private getGripper2SlotIdForAngular__CachedResult: string = undefined;
    public getGripper2SlotIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2SlotIdForAngular__CachedResult === undefined) {
            this.getGripper2SlotIdForAngular__CachedResult = null;
            this.getGripper2SlotIdForAngular__update();
        }
        return this.getGripper2SlotIdForAngular__CachedResult;
    }

    public getGripper2SlotIdForAngular__update(): void {
        
        Promise.resolve(this.getGripper2SlotIdForAngular(
            this.createDomainObserverRegisterFunction('getGripper2SlotIdForAngular__update' + this.computeHash([]), () => this.getGripper2SlotIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2SlotIdForAngular__update' + this.computeHash([]), () => this.getGripper2SlotIdForAngular__update())
        )).then(__v => this.getGripper2SlotIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper2SlotIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper2SlotId(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper2SlotLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "vacuumGripper-2";
        return val_$;
    }

    private getGripper2SlotLabelTextForAngular__CachedResult: string = undefined;
    public getGripper2SlotLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2SlotLabelTextForAngular__CachedResult === undefined) {
            this.getGripper2SlotLabelTextForAngular__CachedResult = null;
            this.getGripper2SlotLabelTextForAngular__update();
        }
        return this.getGripper2SlotLabelTextForAngular__CachedResult;
    }

    public getGripper2SlotLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getGripper2SlotLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getGripper2SlotLabelTextForAngular__update' + this.computeHash([]), () => this.getGripper2SlotLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2SlotLabelTextForAngular__update' + this.computeHash([]), () => this.getGripper2SlotLabelTextForAngular__update())
        )).then(__v => this.getGripper2SlotLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper2SlotLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper2SlotLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper2SlotChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isUseGripper2(__regObsToDomainObj, __regObsToStateVar), "_useGripper2");
        return val_$;
    }

    private getGripper2SlotCheckedForAngular__CachedResult: boolean = undefined;
    public getGripper2SlotCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2SlotCheckedForAngular__CachedResult === undefined) {
            this.getGripper2SlotCheckedForAngular__CachedResult = null;
            this.getGripper2SlotCheckedForAngular__update();
        }
        return this.getGripper2SlotCheckedForAngular__CachedResult;
    }

    public getGripper2SlotCheckedForAngular__update(): void {
        
        Promise.resolve(this.getGripper2SlotCheckedForAngular(
            this.createDomainObserverRegisterFunction('getGripper2SlotCheckedForAngular__update' + this.computeHash([]), () => this.getGripper2SlotCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2SlotCheckedForAngular__update' + this.computeHash([]), () => this.getGripper2SlotCheckedForAngular__update())
        )).then(__v => this.getGripper2SlotCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper2SlotCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGripper2SlotChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertGripper2SlotChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setGripper2SlotChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertGripper2SlotChecked(conv_val_$);
        this.setUseGripper2(val_$);
    }

    public getMultiProcessingSlotId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "multiProcessingSlot";
        return val_$;
    }

    private getMultiProcessingSlotIdForAngular__CachedResult: string = undefined;
    public getMultiProcessingSlotIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingSlotIdForAngular__CachedResult === undefined) {
            this.getMultiProcessingSlotIdForAngular__CachedResult = null;
            this.getMultiProcessingSlotIdForAngular__update();
        }
        return this.getMultiProcessingSlotIdForAngular__CachedResult;
    }

    public getMultiProcessingSlotIdForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingSlotIdForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingSlotIdForAngular__update' + this.computeHash([]), () => this.getMultiProcessingSlotIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingSlotIdForAngular__update' + this.computeHash([]), () => this.getMultiProcessingSlotIdForAngular__update())
        )).then(__v => this.getMultiProcessingSlotIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingSlotIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingSlotId(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessingSlotLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "multiProcessing";
        return val_$;
    }

    private getMultiProcessingSlotLabelTextForAngular__CachedResult: string = undefined;
    public getMultiProcessingSlotLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingSlotLabelTextForAngular__CachedResult === undefined) {
            this.getMultiProcessingSlotLabelTextForAngular__CachedResult = null;
            this.getMultiProcessingSlotLabelTextForAngular__update();
        }
        return this.getMultiProcessingSlotLabelTextForAngular__CachedResult;
    }

    public getMultiProcessingSlotLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingSlotLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingSlotLabelTextForAngular__update' + this.computeHash([]), () => this.getMultiProcessingSlotLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingSlotLabelTextForAngular__update' + this.computeHash([]), () => this.getMultiProcessingSlotLabelTextForAngular__update())
        )).then(__v => this.getMultiProcessingSlotLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingSlotLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingSlotLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessingSlotChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isUseMultiProcessing(__regObsToDomainObj, __regObsToStateVar), "_useMultiProcessing");
        return val_$;
    }

    private getMultiProcessingSlotCheckedForAngular__CachedResult: boolean = undefined;
    public getMultiProcessingSlotCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingSlotCheckedForAngular__CachedResult === undefined) {
            this.getMultiProcessingSlotCheckedForAngular__CachedResult = null;
            this.getMultiProcessingSlotCheckedForAngular__update();
        }
        return this.getMultiProcessingSlotCheckedForAngular__CachedResult;
    }

    public getMultiProcessingSlotCheckedForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingSlotCheckedForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingSlotCheckedForAngular__update' + this.computeHash([]), () => this.getMultiProcessingSlotCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingSlotCheckedForAngular__update' + this.computeHash([]), () => this.getMultiProcessingSlotCheckedForAngular__update())
        )).then(__v => this.getMultiProcessingSlotCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingSlotCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getMultiProcessingSlotChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMultiProcessingSlotChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setMultiProcessingSlotChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertMultiProcessingSlotChecked(conv_val_$);
        this.setUseMultiProcessing(val_$);
    }

    public getHighBaySlotId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "highBaySlot";
        return val_$;
    }

    private getHighBaySlotIdForAngular__CachedResult: string = undefined;
    public getHighBaySlotIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBaySlotIdForAngular__CachedResult === undefined) {
            this.getHighBaySlotIdForAngular__CachedResult = null;
            this.getHighBaySlotIdForAngular__update();
        }
        return this.getHighBaySlotIdForAngular__CachedResult;
    }

    public getHighBaySlotIdForAngular__update(): void {
        
        Promise.resolve(this.getHighBaySlotIdForAngular(
            this.createDomainObserverRegisterFunction('getHighBaySlotIdForAngular__update' + this.computeHash([]), () => this.getHighBaySlotIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBaySlotIdForAngular__update' + this.computeHash([]), () => this.getHighBaySlotIdForAngular__update())
        )).then(__v => this.getHighBaySlotIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBaySlotIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBaySlotId(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBaySlotLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "highBay";
        return val_$;
    }

    private getHighBaySlotLabelTextForAngular__CachedResult: string = undefined;
    public getHighBaySlotLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBaySlotLabelTextForAngular__CachedResult === undefined) {
            this.getHighBaySlotLabelTextForAngular__CachedResult = null;
            this.getHighBaySlotLabelTextForAngular__update();
        }
        return this.getHighBaySlotLabelTextForAngular__CachedResult;
    }

    public getHighBaySlotLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getHighBaySlotLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getHighBaySlotLabelTextForAngular__update' + this.computeHash([]), () => this.getHighBaySlotLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBaySlotLabelTextForAngular__update' + this.computeHash([]), () => this.getHighBaySlotLabelTextForAngular__update())
        )).then(__v => this.getHighBaySlotLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBaySlotLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBaySlotLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBaySlotChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isUseHighBay(__regObsToDomainObj, __regObsToStateVar), "_useHighBay");
        return val_$;
    }

    private getHighBaySlotCheckedForAngular__CachedResult: boolean = undefined;
    public getHighBaySlotCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBaySlotCheckedForAngular__CachedResult === undefined) {
            this.getHighBaySlotCheckedForAngular__CachedResult = null;
            this.getHighBaySlotCheckedForAngular__update();
        }
        return this.getHighBaySlotCheckedForAngular__CachedResult;
    }

    public getHighBaySlotCheckedForAngular__update(): void {
        
        Promise.resolve(this.getHighBaySlotCheckedForAngular(
            this.createDomainObserverRegisterFunction('getHighBaySlotCheckedForAngular__update' + this.computeHash([]), () => this.getHighBaySlotCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBaySlotCheckedForAngular__update' + this.computeHash([]), () => this.getHighBaySlotCheckedForAngular__update())
        )).then(__v => this.getHighBaySlotCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBaySlotCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getHighBaySlotChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertHighBaySlotChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setHighBaySlotChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertHighBaySlotChecked(conv_val_$);
        this.setUseHighBay(val_$);
    }

    public getSlotFieldsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSlotFieldsHeightForAngular__CachedResult: string = undefined;
    public getSlotFieldsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotFieldsHeightForAngular__CachedResult === undefined) {
            this.getSlotFieldsHeightForAngular__CachedResult = null;
            this.getSlotFieldsHeightForAngular__update();
        }
        return this.getSlotFieldsHeightForAngular__CachedResult;
    }

    public getSlotFieldsHeightForAngular__update(): void {
        
        Promise.resolve(this.getSlotFieldsHeightForAngular(
            this.createDomainObserverRegisterFunction('getSlotFieldsHeightForAngular__update' + this.computeHash([]), () => this.getSlotFieldsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotFieldsHeightForAngular__update' + this.computeHash([]), () => this.getSlotFieldsHeightForAngular__update())
        )).then(__v => this.getSlotFieldsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotFieldsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotFieldsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotFieldsWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getSlotFieldsWrapForAngular__CachedResult: string = undefined;
    public getSlotFieldsWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotFieldsWrapForAngular__CachedResult === undefined) {
            this.getSlotFieldsWrapForAngular__CachedResult = null;
            this.getSlotFieldsWrapForAngular__update();
        }
        return this.getSlotFieldsWrapForAngular__CachedResult;
    }

    public getSlotFieldsWrapForAngular__update(): void {
        
        Promise.resolve(this.getSlotFieldsWrapForAngular(
            this.createDomainObserverRegisterFunction('getSlotFieldsWrapForAngular__update' + this.computeHash([]), () => this.getSlotFieldsWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotFieldsWrapForAngular__update' + this.computeHash([]), () => this.getSlotFieldsWrapForAngular__update())
        )).then(__v => this.getSlotFieldsWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotFieldsWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotFieldsWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotFieldsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getSlotFieldsColGapForAngular__CachedResult: string = undefined;
    public getSlotFieldsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotFieldsColGapForAngular__CachedResult === undefined) {
            this.getSlotFieldsColGapForAngular__CachedResult = null;
            this.getSlotFieldsColGapForAngular__update();
        }
        return this.getSlotFieldsColGapForAngular__CachedResult;
    }

    public getSlotFieldsColGapForAngular__update(): void {
        
        Promise.resolve(this.getSlotFieldsColGapForAngular(
            this.createDomainObserverRegisterFunction('getSlotFieldsColGapForAngular__update' + this.computeHash([]), () => this.getSlotFieldsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotFieldsColGapForAngular__update' + this.computeHash([]), () => this.getSlotFieldsColGapForAngular__update())
        )).then(__v => this.getSlotFieldsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotFieldsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotFieldsColGap(__regObsToDomainObj, __regObsToStateVar);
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

    public async hasEstimate(val_$_$0: string, val_$_$1: string, val_$_$2: boolean, val_$_$3: boolean, val_$_$4: boolean, val_$_$5: boolean, val_$_$6: boolean, val_$_$7: boolean, val_$_$8: string, val_$_$9: string, val_$_$10: string, val_$_$11: string, val_$_$12: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async getEstimateText(val_$_$0: string, val_$_$1: string, val_$_$2: boolean, val_$_$3: boolean, val_$_$4: boolean, val_$_$5: boolean, val_$_$6: boolean, val_$_$7: boolean, val_$_$8: string, val_$_$9: string, val_$_$10: string, val_$_$11: string, val_$_$12: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getEstimateTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getEstimateText(__regObsToStateVar(this.getSpeed(__regObsToDomainObj, __regObsToStateVar), "_speed"), __regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode"), __regObsToStateVar(this.isUseSortingLine(__regObsToDomainObj, __regObsToStateVar), "_useSortingLine"), __regObsToStateVar(this.isUseGripper1(__regObsToDomainObj, __regObsToStateVar), "_useGripper1"), __regObsToStateVar(this.isUseConveyorBelt(__regObsToDomainObj, __regObsToStateVar), "_useConveyorBelt"), __regObsToStateVar(this.isUseGripper2(__regObsToDomainObj, __regObsToStateVar), "_useGripper2"), __regObsToStateVar(this.isUseMultiProcessing(__regObsToDomainObj, __regObsToStateVar), "_useMultiProcessing"), __regObsToStateVar(this.isUseHighBay(__regObsToDomainObj, __regObsToStateVar), "_useHighBay"), __regObsToStateVar(this.getErrorChance(__regObsToDomainObj, __regObsToStateVar), "_errorChance"), __regObsToStateVar(this.getRecoveryTime(__regObsToDomainObj, __regObsToStateVar), "_recoveryTime"), __regObsToStateVar(this.getRedCount(__regObsToDomainObj, __regObsToStateVar), "_redCount"), __regObsToStateVar(this.getBlueCount(__regObsToDomainObj, __regObsToStateVar), "_blueCount"), __regObsToStateVar(this.getPackageOrder(__regObsToDomainObj, __regObsToStateVar), "_packageOrder"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEstimateTextValueForAngular__CachedResult: string = undefined;
    public getEstimateTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateTextValueForAngular__CachedResult === undefined) {
            this.getEstimateTextValueForAngular__CachedResult = null;
            this.getEstimateTextValueForAngular__update();
        }
        return this.getEstimateTextValueForAngular__CachedResult;
    }

    public getEstimateTextValueForAngular__update(): void {
        
        Promise.resolve(this.getEstimateTextValueForAngular(
            this.createDomainObserverRegisterFunction('getEstimateTextValueForAngular__update' + this.computeHash([]), () => this.getEstimateTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateTextValueForAngular__update' + this.computeHash([]), () => this.getEstimateTextValueForAngular__update())
        )).then(__v => this.getEstimateTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getEstimateTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getEstimateTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.hasEstimate(__regObsToStateVar(this.getSpeed(__regObsToDomainObj, __regObsToStateVar), "_speed"), __regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode"), __regObsToStateVar(this.isUseSortingLine(__regObsToDomainObj, __regObsToStateVar), "_useSortingLine"), __regObsToStateVar(this.isUseGripper1(__regObsToDomainObj, __regObsToStateVar), "_useGripper1"), __regObsToStateVar(this.isUseConveyorBelt(__regObsToDomainObj, __regObsToStateVar), "_useConveyorBelt"), __regObsToStateVar(this.isUseGripper2(__regObsToDomainObj, __regObsToStateVar), "_useGripper2"), __regObsToStateVar(this.isUseMultiProcessing(__regObsToDomainObj, __regObsToStateVar), "_useMultiProcessing"), __regObsToStateVar(this.isUseHighBay(__regObsToDomainObj, __regObsToStateVar), "_useHighBay"), __regObsToStateVar(this.getErrorChance(__regObsToDomainObj, __regObsToStateVar), "_errorChance"), __regObsToStateVar(this.getRecoveryTime(__regObsToDomainObj, __regObsToStateVar), "_recoveryTime"), __regObsToStateVar(this.getRedCount(__regObsToDomainObj, __regObsToStateVar), "_redCount"), __regObsToStateVar(this.getBlueCount(__regObsToDomainObj, __regObsToStateVar), "_blueCount"), __regObsToStateVar(this.getPackageOrder(__regObsToDomainObj, __regObsToStateVar), "_packageOrder"), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getGuard1ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard1Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async isLongRun(val_$_$0: string, val_$_$1: string, val_$_$2: boolean, val_$_$3: boolean, val_$_$4: boolean, val_$_$5: boolean, val_$_$6: boolean, val_$_$7: boolean, val_$_$8: string, val_$_$9: string, val_$_$10: string, val_$_$11: string, val_$_$12: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public getEstimateWarningValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "The estimated real time is above 10 minutes";
        return val_$;
    }

    private getEstimateWarningValueForAngular__CachedResult: string = undefined;
    public getEstimateWarningValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateWarningValueForAngular__CachedResult === undefined) {
            this.getEstimateWarningValueForAngular__CachedResult = null;
            this.getEstimateWarningValueForAngular__update();
        }
        return this.getEstimateWarningValueForAngular__CachedResult;
    }

    public getEstimateWarningValueForAngular__update(): void {
        
        Promise.resolve(this.getEstimateWarningValueForAngular(
            this.createDomainObserverRegisterFunction('getEstimateWarningValueForAngular__update' + this.computeHash([]), () => this.getEstimateWarningValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateWarningValueForAngular__update' + this.computeHash([]), () => this.getEstimateWarningValueForAngular__update())
        )).then(__v => this.getEstimateWarningValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateWarningValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateWarningValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isLongRun(__regObsToStateVar(this.getSpeed(__regObsToDomainObj, __regObsToStateVar), "_speed"), __regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode"), __regObsToStateVar(this.isUseSortingLine(__regObsToDomainObj, __regObsToStateVar), "_useSortingLine"), __regObsToStateVar(this.isUseGripper1(__regObsToDomainObj, __regObsToStateVar), "_useGripper1"), __regObsToStateVar(this.isUseConveyorBelt(__regObsToDomainObj, __regObsToStateVar), "_useConveyorBelt"), __regObsToStateVar(this.isUseGripper2(__regObsToDomainObj, __regObsToStateVar), "_useGripper2"), __regObsToStateVar(this.isUseMultiProcessing(__regObsToDomainObj, __regObsToStateVar), "_useMultiProcessing"), __regObsToStateVar(this.isUseHighBay(__regObsToDomainObj, __regObsToStateVar), "_useHighBay"), __regObsToStateVar(this.getErrorChance(__regObsToDomainObj, __regObsToStateVar), "_errorChance"), __regObsToStateVar(this.getRecoveryTime(__regObsToDomainObj, __regObsToStateVar), "_recoveryTime"), __regObsToStateVar(this.getRedCount(__regObsToDomainObj, __regObsToStateVar), "_redCount"), __regObsToStateVar(this.getBlueCount(__regObsToDomainObj, __regObsToStateVar), "_blueCount"), __regObsToStateVar(this.getPackageOrder(__regObsToDomainObj, __regObsToStateVar), "_packageOrder"), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getGuard2ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard2Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public hasMessage(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getFormErrorValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getFormMessage(__regObsToDomainObj, __regObsToStateVar), "_formMessage");
        return val_$;
    }

    private getFormErrorValueForAngular__CachedResult: string = undefined;
    public getFormErrorValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormErrorValueForAngular__CachedResult === undefined) {
            this.getFormErrorValueForAngular__CachedResult = null;
            this.getFormErrorValueForAngular__update();
        }
        return this.getFormErrorValueForAngular__CachedResult;
    }

    public getFormErrorValueForAngular__update(): void {
        
        Promise.resolve(this.getFormErrorValueForAngular(
            this.createDomainObserverRegisterFunction('getFormErrorValueForAngular__update' + this.computeHash([]), () => this.getFormErrorValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormErrorValueForAngular__update' + this.computeHash([]), () => this.getFormErrorValueForAngular__update())
        )).then(__v => this.getFormErrorValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormErrorValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormErrorValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasMessage(__regObsToStateVar(this.getFormMessage(__regObsToDomainObj, __regObsToStateVar), "_formMessage"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard3ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard3ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard3ConditionForAngular__CachedResult === undefined) {
            this.getGuard3ConditionForAngular__CachedResult = null;
            this.getGuard3ConditionForAngular__update();
        }
        return this.getGuard3ConditionForAngular__CachedResult;
    }

    public getGuard3ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard3ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard3ConditionForAngular__update' + this.computeHash([]), () => this.getGuard3ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard3ConditionForAngular__update' + this.computeHash([]), () => this.getGuard3ConditionForAngular__update())
        )).then(__v => this.getGuard3ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard3ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard3Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async start(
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
        if (await this.start() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.start()));
        }
    }

    public getFormHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getFormHeightForAngular__CachedResult: string = undefined;
    public getFormHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormHeightForAngular__CachedResult === undefined) {
            this.getFormHeightForAngular__CachedResult = null;
            this.getFormHeightForAngular__update();
        }
        return this.getFormHeightForAngular__CachedResult;
    }

    public getFormHeightForAngular__update(): void {
        
        Promise.resolve(this.getFormHeightForAngular(
            this.createDomainObserverRegisterFunction('getFormHeightForAngular__update' + this.computeHash([]), () => this.getFormHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormHeightForAngular__update' + this.computeHash([]), () => this.getFormHeightForAngular__update())
        )).then(__v => this.getFormHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFormRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.75rem";
        return val_$;
    }

    private getFormRowGapForAngular__CachedResult: string = undefined;
    public getFormRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormRowGapForAngular__CachedResult === undefined) {
            this.getFormRowGapForAngular__CachedResult = null;
            this.getFormRowGapForAngular__update();
        }
        return this.getFormRowGapForAngular__CachedResult;
    }

    public getFormRowGapForAngular__update(): void {
        
        Promise.resolve(this.getFormRowGapForAngular(
            this.createDomainObserverRegisterFunction('getFormRowGapForAngular__update' + this.computeHash([]), () => this.getFormRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormRowGapForAngular__update' + this.computeHash([]), () => this.getFormRowGapForAngular__update())
        )).then(__v => this.getFormRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    initFormMessage() {
        if (!this._formMessageSetExternally){
            this.setFormMessage("");
        }
    }

    initVerboseLog() {
        if (!this._verboseLogSetExternally){
            this.setVerboseLog(false);
        }
        this.initFormMessage();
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

    initUseHighBay() {
        if (!this._useHighBaySetExternally){
            this.setUseHighBay(false);
        }
        this.initErrorChance();
    }

    initUseMultiProcessing() {
        if (!this._useMultiProcessingSetExternally){
            this.setUseMultiProcessing(false);
        }
        this.initUseHighBay();
    }

    initUseGripper2() {
        if (!this._useGripper2SetExternally){
            this.setUseGripper2(false);
        }
        this.initUseMultiProcessing();
    }

    initUseConveyorBelt() {
        if (!this._useConveyorBeltSetExternally){
            this.setUseConveyorBelt(false);
        }
        this.initUseGripper2();
    }

    initUseGripper1() {
        if (!this._useGripper1SetExternally){
            this.setUseGripper1(false);
        }
        this.initUseConveyorBelt();
    }

    initUseSortingLine() {
        if (!this._useSortingLineSetExternally){
            this.setUseSortingLine(false);
        }
        this.initUseGripper1();
    }

    initMode() {
        if (!this._modeSetExternally){
            this.setMode("partial");
        }
        this.initUseSortingLine();
    }

    initSpeed() {
        if (!this._speedSetExternally){
            this.setSpeed("1");
        }
        this.initMode();
    }

    initRunName() {
        if (!this._runNameSetExternally){
        }
        this.initSpeed();
    }

    async initSimulations() {
        if (!this._simulationsSetExternally){
            this.setSimulationsInternal((await GemListUtil.toArraySync((await DtpsManager.getSimulationList()))));
        }
        this.initRunName();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSimulations();
    }

    public destroy() {
    }
}
NewRunFormTOP["__class"] = "gui.simulation.NewRunFormTOP";



