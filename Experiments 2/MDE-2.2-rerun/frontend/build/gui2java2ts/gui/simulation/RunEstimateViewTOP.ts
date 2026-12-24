/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunEstimateViewTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunEstimateViewTOP.nextId++;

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
            let hash: number = RunEstimateViewTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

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

    /*private*/ _speed: string;

    _speedSetExternally: boolean;

    /*private*/ _packageOrder: string;

    _packageOrderSetExternally: boolean;

    /*private*/ _errorChance: string;

    _errorChanceSetExternally: boolean;

    /*private*/ _recoveryTime: string;

    _recoveryTimeSetExternally: boolean;

    /*private*/ _redCount: string;

    _redCountSetExternally: boolean;

    /*private*/ _blueCount: string;

    _blueCountSetExternally: boolean;

    public constructor() {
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
        if (this._speed === undefined) { this._speed = null; }
        this._speedSetExternally = false;
        if (this._packageOrder === undefined) { this._packageOrder = null; }
        this._packageOrderSetExternally = false;
        if (this._errorChance === undefined) { this._errorChance = null; }
        this._errorChanceSetExternally = false;
        if (this._recoveryTime === undefined) { this._recoveryTime = null; }
        this._recoveryTimeSetExternally = false;
        if (this._redCount === undefined) { this._redCount = null; }
        this._redCountSetExternally = false;
        if (this._blueCount === undefined) { this._blueCount = null; }
        this._blueCountSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_mode", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_sortingLineChosen", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripper1Chosen", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_conveyorBeltChosen", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripper2Chosen", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_multiProcessingChosen", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_highBayChosen", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_speed", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_packageOrder", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_errorChance", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_recoveryTime", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_redCount", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_blueCount", "gui.simulation.RunEstimateView" + this.uniqueIdentifier);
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

    public hasEstimate(val_$_$0: string, val_$_$1: boolean, val_$_$2: boolean, val_$_$3: boolean, val_$_$4: boolean, val_$_$5: boolean, val_$_$6: boolean, val_$_$7: string, val_$_$8: string, val_$_$9: string, val_$_$10: string, val_$_$11: string, val_$_$12: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public estimate(val_$_$0: string, val_$_$1: boolean, val_$_$2: boolean, val_$_$3: boolean, val_$_$4: boolean, val_$_$5: boolean, val_$_$6: boolean, val_$_$7: string, val_$_$8: string, val_$_$9: string, val_$_$10: string, val_$_$11: string, val_$_$12: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getEstimateTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.estimate(__regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode"), __regObsToStateVar(this.isSortingLineChosen(__regObsToDomainObj, __regObsToStateVar), "_sortingLineChosen"), __regObsToStateVar(this.isVacuumGripper1Chosen(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper1Chosen"), __regObsToStateVar(this.isConveyorBeltChosen(__regObsToDomainObj, __regObsToStateVar), "_conveyorBeltChosen"), __regObsToStateVar(this.isVacuumGripper2Chosen(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper2Chosen"), __regObsToStateVar(this.isMultiProcessingChosen(__regObsToDomainObj, __regObsToStateVar), "_multiProcessingChosen"), __regObsToStateVar(this.isHighBayChosen(__regObsToDomainObj, __regObsToStateVar), "_highBayChosen"), __regObsToStateVar(this.getSpeed(__regObsToDomainObj, __regObsToStateVar), "_speed"), __regObsToStateVar(this.getPackageOrder(__regObsToDomainObj, __regObsToStateVar), "_packageOrder"), __regObsToStateVar(this.getErrorChance(__regObsToDomainObj, __regObsToStateVar), "_errorChance"), __regObsToStateVar(this.getRecoveryTime(__regObsToDomainObj, __regObsToStateVar), "_recoveryTime"), __regObsToStateVar(this.getRedCount(__regObsToDomainObj, __regObsToStateVar), "_redCount"), __regObsToStateVar(this.getBlueCount(__regObsToDomainObj, __regObsToStateVar), "_blueCount"), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getEstimateTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimateTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getEstimateTextHeightForAngular__CachedResult: string = undefined;
    public getEstimateTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateTextHeightForAngular__CachedResult === undefined) {
            this.getEstimateTextHeightForAngular__CachedResult = null;
            this.getEstimateTextHeightForAngular__update();
        }
        return this.getEstimateTextHeightForAngular__CachedResult;
    }

    public getEstimateTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getEstimateTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getEstimateTextHeightForAngular__update' + this.computeHash([]), () => this.getEstimateTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateTextHeightForAngular__update' + this.computeHash([]), () => this.getEstimateTextHeightForAngular__update())
        )).then(__v => this.getEstimateTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasEstimate(__regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode"), __regObsToStateVar(this.isSortingLineChosen(__regObsToDomainObj, __regObsToStateVar), "_sortingLineChosen"), __regObsToStateVar(this.isVacuumGripper1Chosen(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper1Chosen"), __regObsToStateVar(this.isConveyorBeltChosen(__regObsToDomainObj, __regObsToStateVar), "_conveyorBeltChosen"), __regObsToStateVar(this.isVacuumGripper2Chosen(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper2Chosen"), __regObsToStateVar(this.isMultiProcessingChosen(__regObsToDomainObj, __regObsToStateVar), "_multiProcessingChosen"), __regObsToStateVar(this.isHighBayChosen(__regObsToDomainObj, __regObsToStateVar), "_highBayChosen"), __regObsToStateVar(this.getSpeed(__regObsToDomainObj, __regObsToStateVar), "_speed"), __regObsToStateVar(this.getPackageOrder(__regObsToDomainObj, __regObsToStateVar), "_packageOrder"), __regObsToStateVar(this.getErrorChance(__regObsToDomainObj, __regObsToStateVar), "_errorChance"), __regObsToStateVar(this.getRecoveryTime(__regObsToDomainObj, __regObsToStateVar), "_recoveryTime"), __regObsToStateVar(this.getRedCount(__regObsToDomainObj, __regObsToStateVar), "_redCount"), __regObsToStateVar(this.getBlueCount(__regObsToDomainObj, __regObsToStateVar), "_blueCount"), __regObsToDomainObj, __regObsToStateVar);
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

    public isLongRun(val_$_$0: string, val_$_$1: boolean, val_$_$2: boolean, val_$_$3: boolean, val_$_$4: boolean, val_$_$5: boolean, val_$_$6: boolean, val_$_$7: string, val_$_$8: string, val_$_$9: string, val_$_$10: string, val_$_$11: string, val_$_$12: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getLongRunTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "The estimated real time is above 10 minutes.";
        return val_$;
    }

    private getLongRunTextValueForAngular__CachedResult: string = undefined;
    public getLongRunTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLongRunTextValueForAngular__CachedResult === undefined) {
            this.getLongRunTextValueForAngular__CachedResult = null;
            this.getLongRunTextValueForAngular__update();
        }
        return this.getLongRunTextValueForAngular__CachedResult;
    }

    public getLongRunTextValueForAngular__update(): void {
        
        Promise.resolve(this.getLongRunTextValueForAngular(
            this.createDomainObserverRegisterFunction('getLongRunTextValueForAngular__update' + this.computeHash([]), () => this.getLongRunTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLongRunTextValueForAngular__update' + this.computeHash([]), () => this.getLongRunTextValueForAngular__update())
        )).then(__v => this.getLongRunTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLongRunTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLongRunTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLongRunTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLongRunTextHeightForAngular__CachedResult: string = undefined;
    public getLongRunTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLongRunTextHeightForAngular__CachedResult === undefined) {
            this.getLongRunTextHeightForAngular__CachedResult = null;
            this.getLongRunTextHeightForAngular__update();
        }
        return this.getLongRunTextHeightForAngular__CachedResult;
    }

    public getLongRunTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getLongRunTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getLongRunTextHeightForAngular__update' + this.computeHash([]), () => this.getLongRunTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLongRunTextHeightForAngular__update' + this.computeHash([]), () => this.getLongRunTextHeightForAngular__update())
        )).then(__v => this.getLongRunTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLongRunTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLongRunTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isLongRun(__regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode"), __regObsToStateVar(this.isSortingLineChosen(__regObsToDomainObj, __regObsToStateVar), "_sortingLineChosen"), __regObsToStateVar(this.isVacuumGripper1Chosen(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper1Chosen"), __regObsToStateVar(this.isConveyorBeltChosen(__regObsToDomainObj, __regObsToStateVar), "_conveyorBeltChosen"), __regObsToStateVar(this.isVacuumGripper2Chosen(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper2Chosen"), __regObsToStateVar(this.isMultiProcessingChosen(__regObsToDomainObj, __regObsToStateVar), "_multiProcessingChosen"), __regObsToStateVar(this.isHighBayChosen(__regObsToDomainObj, __regObsToStateVar), "_highBayChosen"), __regObsToStateVar(this.getSpeed(__regObsToDomainObj, __regObsToStateVar), "_speed"), __regObsToStateVar(this.getPackageOrder(__regObsToDomainObj, __regObsToStateVar), "_packageOrder"), __regObsToStateVar(this.getErrorChance(__regObsToDomainObj, __regObsToStateVar), "_errorChance"), __regObsToStateVar(this.getRecoveryTime(__regObsToDomainObj, __regObsToStateVar), "_recoveryTime"), __regObsToStateVar(this.getRedCount(__regObsToDomainObj, __regObsToStateVar), "_redCount"), __regObsToStateVar(this.getBlueCount(__regObsToDomainObj, __regObsToStateVar), "_blueCount"), __regObsToDomainObj, __regObsToStateVar);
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

    public getEstimateBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getEstimateBodyRowGapForAngular__CachedResult: string = undefined;
    public getEstimateBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateBodyRowGapForAngular__CachedResult === undefined) {
            this.getEstimateBodyRowGapForAngular__CachedResult = null;
            this.getEstimateBodyRowGapForAngular__update();
        }
        return this.getEstimateBodyRowGapForAngular__CachedResult;
    }

    public getEstimateBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEstimateBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEstimateBodyRowGapForAngular__update' + this.computeHash([]), () => this.getEstimateBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateBodyRowGapForAngular__update' + this.computeHash([]), () => this.getEstimateBodyRowGapForAngular__update())
        )).then(__v => this.getEstimateBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEstimateBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEstimateBodyHeightForAngular__CachedResult: string = undefined;
    public getEstimateBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEstimateBodyHeightForAngular__CachedResult === undefined) {
            this.getEstimateBodyHeightForAngular__CachedResult = null;
            this.getEstimateBodyHeightForAngular__update();
        }
        return this.getEstimateBodyHeightForAngular__CachedResult;
    }

    public getEstimateBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getEstimateBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getEstimateBodyHeightForAngular__update' + this.computeHash([]), () => this.getEstimateBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEstimateBodyHeightForAngular__update' + this.computeHash([]), () => this.getEstimateBodyHeightForAngular__update())
        )).then(__v => this.getEstimateBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEstimateBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEstimateBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initBlueCount() {
        if (!this._blueCountSetExternally){
        }
    }

    initRedCount() {
        if (!this._redCountSetExternally){
        }
        this.initBlueCount();
    }

    initRecoveryTime() {
        if (!this._recoveryTimeSetExternally){
        }
        this.initRedCount();
    }

    initErrorChance() {
        if (!this._errorChanceSetExternally){
        }
        this.initRecoveryTime();
    }

    initPackageOrder() {
        if (!this._packageOrderSetExternally){
        }
        this.initErrorChance();
    }

    initSpeed() {
        if (!this._speedSetExternally){
        }
        this.initPackageOrder();
    }

    initHighBayChosen() {
        if (!this._highBayChosenSetExternally){
        }
        this.initSpeed();
    }

    initMultiProcessingChosen() {
        if (!this._multiProcessingChosenSetExternally){
        }
        this.initHighBayChosen();
    }

    initVacuumGripper2Chosen() {
        if (!this._vacuumGripper2ChosenSetExternally){
        }
        this.initMultiProcessingChosen();
    }

    initConveyorBeltChosen() {
        if (!this._conveyorBeltChosenSetExternally){
        }
        this.initVacuumGripper2Chosen();
    }

    initVacuumGripper1Chosen() {
        if (!this._vacuumGripper1ChosenSetExternally){
        }
        this.initConveyorBeltChosen();
    }

    initSortingLineChosen() {
        if (!this._sortingLineChosenSetExternally){
        }
        this.initVacuumGripper1Chosen();
    }

    initMode() {
        if (!this._modeSetExternally){
        }
        this.initSortingLineChosen();
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initMode();
    }

    public destroy() {
    }
}
RunEstimateViewTOP["__class"] = "gui.simulation.RunEstimateViewTOP";



