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
export abstract class ComparisonBoardTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ComparisonBoardTOP.nextId++;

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
            let hash: number = ComparisonBoardTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.ComparisonBoard" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.ComparisonBoard" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _simulations: Array<Simulation>;

    _simulationsSetExternally: boolean;

    /*private*/ _leftId: string;

    _leftIdSetExternally: boolean;

    /*private*/ _rightId: string;

    _rightIdSetExternally: boolean;

    public constructor() {
        if (this._simulations === undefined) { this._simulations = null; }
        this._simulationsSetExternally = false;
        if (this._leftId === undefined) { this._leftId = null; }
        this._leftIdSetExternally = false;
        if (this._rightId === undefined) { this._rightId = null; }
        this._rightIdSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulations", "gui.simulation.ComparisonBoard" + this.uniqueIdentifier);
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

    public getLeftId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._leftId;
    }

    private getLeftIdForAngular__CachedResult: string = undefined;
    public getLeftIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftIdForAngular__CachedResult === undefined) {
            this.getLeftIdForAngular__CachedResult = null;
            this.getLeftIdForAngular__update();
        }
        return this.getLeftIdForAngular__CachedResult;
    }

    public getLeftIdForAngular__update(): void {
        
        Promise.resolve(this.getLeftIdForAngular(
            this.createDomainObserverRegisterFunction('getLeftIdForAngular__update' + this.computeHash([]), () => this.getLeftIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftIdForAngular__update' + this.computeHash([]), () => this.getLeftIdForAngular__update())
        )).then(__v => this.getLeftIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getLeftId(__regObsToDomainObj, __regObsToStateVar), "_leftId");
    }

    public notifyLeftIdObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_leftId", "gui.simulation.ComparisonBoard" + this.uniqueIdentifier);
        this.getLeftIdForAngular__update();
    }

    public setLeftId(val: string) {
        this._leftIdSetExternally = true;
        this._leftId = val;
        this.notifyLeftIdObservers();
    }

    setLeftIdInternal(val: string) {
        this._leftId = val;
    }

    public getRightId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._rightId;
    }

    private getRightIdForAngular__CachedResult: string = undefined;
    public getRightIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightIdForAngular__CachedResult === undefined) {
            this.getRightIdForAngular__CachedResult = null;
            this.getRightIdForAngular__update();
        }
        return this.getRightIdForAngular__CachedResult;
    }

    public getRightIdForAngular__update(): void {
        
        Promise.resolve(this.getRightIdForAngular(
            this.createDomainObserverRegisterFunction('getRightIdForAngular__update' + this.computeHash([]), () => this.getRightIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightIdForAngular__update' + this.computeHash([]), () => this.getRightIdForAngular__update())
        )).then(__v => this.getRightIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getRightId(__regObsToDomainObj, __regObsToStateVar), "_rightId");
    }

    public notifyRightIdObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_rightId", "gui.simulation.ComparisonBoard" + this.uniqueIdentifier);
        this.getRightIdForAngular__update();
    }

    public setRightId(val: string) {
        this._rightIdSetExternally = true;
        this._rightId = val;
        this.notifyRightIdObservers();
    }

    setRightIdInternal(val: string) {
        this._rightId = val;
    }

    public async choices(val_$_$0: Array<Simulation>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getLeftInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getLeftInputWidthForAngular__CachedResult: string = undefined;
    public getLeftInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftInputWidthForAngular__CachedResult === undefined) {
            this.getLeftInputWidthForAngular__CachedResult = null;
            this.getLeftInputWidthForAngular__update();
        }
        return this.getLeftInputWidthForAngular__CachedResult;
    }

    public getLeftInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getLeftInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getLeftInputWidthForAngular__update' + this.computeHash([]), () => this.getLeftInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftInputWidthForAngular__update' + this.computeHash([]), () => this.getLeftInputWidthForAngular__update())
        )).then(__v => this.getLeftInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLeftInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Left run";
        return val_$;
    }

    private getLeftInputLabelTextForAngular__CachedResult: string = undefined;
    public getLeftInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftInputLabelTextForAngular__CachedResult === undefined) {
            this.getLeftInputLabelTextForAngular__CachedResult = null;
            this.getLeftInputLabelTextForAngular__update();
        }
        return this.getLeftInputLabelTextForAngular__CachedResult;
    }

    public getLeftInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getLeftInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getLeftInputLabelTextForAngular__update' + this.computeHash([]), () => this.getLeftInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftInputLabelTextForAngular__update' + this.computeHash([]), () => this.getLeftInputLabelTextForAngular__update())
        )).then(__v => this.getLeftInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getLeftInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.choices((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getLeftInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getLeftInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftInputOptionsForAngular__CachedResult === undefined) {
            this.getLeftInputOptionsForAngular__CachedResult = null;
            this.getLeftInputOptionsForAngular__update();
        }
        return this.getLeftInputOptionsForAngular__CachedResult;
    }

    public getLeftInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getLeftInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getLeftInputOptionsForAngular__update' + this.computeHash([]), () => this.getLeftInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftInputOptionsForAngular__update' + this.computeHash([]), () => this.getLeftInputOptionsForAngular__update())
        )).then(__v => this.getLeftInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLeftInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getLeftInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLeftInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getLeftId(__regObsToDomainObj, __regObsToStateVar), "_leftId");
        return val_$;
    }

    private getLeftInputEntryForAngular__CachedResult: string = undefined;
    public getLeftInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftInputEntryForAngular__CachedResult === undefined) {
            this.getLeftInputEntryForAngular__CachedResult = null;
            this.getLeftInputEntryForAngular__update();
        }
        return this.getLeftInputEntryForAngular__CachedResult;
    }

    public getLeftInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getLeftInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getLeftInputEntryForAngular__update' + this.computeHash([]), () => this.getLeftInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftInputEntryForAngular__update' + this.computeHash([]), () => this.getLeftInputEntryForAngular__update())
        )).then(__v => this.getLeftInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertLeftInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setLeftInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertLeftInputEntry(conv_val_$);
        this.setLeftId(val_$);
    }

    public async chosen(val_$_$0: Array<Simulation>, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return null;
    }

    public getLeftValuesRun(leftRun: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(leftRun);
        if (false){
            return null;
        }
        const val_$: Simulation = leftRun;
        return val_$;
    }

    private getLeftValuesRunForAngular__CachedResult: ManyKeysMap<any, Simulation> = new ManyKeysMap()
    public getLeftValuesRunForAngular__ChangeDetection(leftRun: Simulation): Simulation {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftValuesRunForAngular__CachedResult.get([leftRun.getGemId()]) === undefined) {
            this.getLeftValuesRunForAngular__CachedResult.set([leftRun.getGemId()], null);
            this.getLeftValuesRunForAngular__update(leftRun);
        }
        return this.getLeftValuesRunForAngular__CachedResult.get([leftRun.getGemId()]);
    }

    public getLeftValuesRunForAngular__update(leftRun: Simulation): void {
        
        Promise.resolve(this.getLeftValuesRunForAngular(leftRun,
            this.createDomainObserverRegisterFunction('getLeftValuesRunForAngular__update' + this.computeHash([leftRun]), () => this.getLeftValuesRunForAngular__update(leftRun)),
            this.createStateVarObserverRegisterFunction('getLeftValuesRunForAngular__update' + this.computeHash([leftRun]), () => this.getLeftValuesRunForAngular__update(leftRun))
        )).then(__v => this.getLeftValuesRunForAngular__CachedResult.set([leftRun.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getLeftValuesRunForAngular(leftRun: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(leftRun);
        return __regObsToDomainObj(this.getLeftValuesRun(leftRun, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt0Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.chosen((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToStateVar(this.getLeftId(__regObsToDomainObj, __regObsToStateVar), "_leftId"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt0IterableForAngular__CachedResult: Array<Simulation> = undefined;
    public getIt0IterableForAngular__ChangeDetection(): Array<Simulation> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt0Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLeftPlaceHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLeftPlaceHeightForAngular__CachedResult: string = undefined;
    public getLeftPlaceHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftPlaceHeightForAngular__CachedResult === undefined) {
            this.getLeftPlaceHeightForAngular__CachedResult = null;
            this.getLeftPlaceHeightForAngular__update();
        }
        return this.getLeftPlaceHeightForAngular__CachedResult;
    }

    public getLeftPlaceHeightForAngular__update(): void {
        
        Promise.resolve(this.getLeftPlaceHeightForAngular(
            this.createDomainObserverRegisterFunction('getLeftPlaceHeightForAngular__update' + this.computeHash([]), () => this.getLeftPlaceHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftPlaceHeightForAngular__update' + this.computeHash([]), () => this.getLeftPlaceHeightForAngular__update())
        )).then(__v => this.getLeftPlaceHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftPlaceHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftPlaceHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async isMissing(val_$_$0: Array<Simulation>, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public getLeftNoneValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "No run chosen";
        return val_$;
    }

    private getLeftNoneValueForAngular__CachedResult: string = undefined;
    public getLeftNoneValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftNoneValueForAngular__CachedResult === undefined) {
            this.getLeftNoneValueForAngular__CachedResult = null;
            this.getLeftNoneValueForAngular__update();
        }
        return this.getLeftNoneValueForAngular__CachedResult;
    }

    public getLeftNoneValueForAngular__update(): void {
        
        Promise.resolve(this.getLeftNoneValueForAngular(
            this.createDomainObserverRegisterFunction('getLeftNoneValueForAngular__update' + this.computeHash([]), () => this.getLeftNoneValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftNoneValueForAngular__update' + this.computeHash([]), () => this.getLeftNoneValueForAngular__update())
        )).then(__v => this.getLeftNoneValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftNoneValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftNoneValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLeftNoneHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLeftNoneHeightForAngular__CachedResult: string = undefined;
    public getLeftNoneHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftNoneHeightForAngular__CachedResult === undefined) {
            this.getLeftNoneHeightForAngular__CachedResult = null;
            this.getLeftNoneHeightForAngular__update();
        }
        return this.getLeftNoneHeightForAngular__CachedResult;
    }

    public getLeftNoneHeightForAngular__update(): void {
        
        Promise.resolve(this.getLeftNoneHeightForAngular(
            this.createDomainObserverRegisterFunction('getLeftNoneHeightForAngular__update' + this.computeHash([]), () => this.getLeftNoneHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftNoneHeightForAngular__update' + this.computeHash([]), () => this.getLeftNoneHeightForAngular__update())
        )).then(__v => this.getLeftNoneHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftNoneHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftNoneHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isMissing((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToStateVar(this.getLeftId(__regObsToDomainObj, __regObsToStateVar), "_leftId"), __regObsToDomainObj, __regObsToStateVar);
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

    public getLeftSideWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "28rem";
        return val_$;
    }

    private getLeftSideWidthForAngular__CachedResult: string = undefined;
    public getLeftSideWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftSideWidthForAngular__CachedResult === undefined) {
            this.getLeftSideWidthForAngular__CachedResult = null;
            this.getLeftSideWidthForAngular__update();
        }
        return this.getLeftSideWidthForAngular__CachedResult;
    }

    public getLeftSideWidthForAngular__update(): void {
        
        Promise.resolve(this.getLeftSideWidthForAngular(
            this.createDomainObserverRegisterFunction('getLeftSideWidthForAngular__update' + this.computeHash([]), () => this.getLeftSideWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftSideWidthForAngular__update' + this.computeHash([]), () => this.getLeftSideWidthForAngular__update())
        )).then(__v => this.getLeftSideWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftSideWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftSideWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLeftSideRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getLeftSideRowGapForAngular__CachedResult: string = undefined;
    public getLeftSideRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftSideRowGapForAngular__CachedResult === undefined) {
            this.getLeftSideRowGapForAngular__CachedResult = null;
            this.getLeftSideRowGapForAngular__update();
        }
        return this.getLeftSideRowGapForAngular__CachedResult;
    }

    public getLeftSideRowGapForAngular__update(): void {
        
        Promise.resolve(this.getLeftSideRowGapForAngular(
            this.createDomainObserverRegisterFunction('getLeftSideRowGapForAngular__update' + this.computeHash([]), () => this.getLeftSideRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftSideRowGapForAngular__update' + this.computeHash([]), () => this.getLeftSideRowGapForAngular__update())
        )).then(__v => this.getLeftSideRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftSideRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftSideRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLeftSideHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLeftSideHeightForAngular__CachedResult: string = undefined;
    public getLeftSideHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftSideHeightForAngular__CachedResult === undefined) {
            this.getLeftSideHeightForAngular__CachedResult = null;
            this.getLeftSideHeightForAngular__update();
        }
        return this.getLeftSideHeightForAngular__CachedResult;
    }

    public getLeftSideHeightForAngular__update(): void {
        
        Promise.resolve(this.getLeftSideHeightForAngular(
            this.createDomainObserverRegisterFunction('getLeftSideHeightForAngular__update' + this.computeHash([]), () => this.getLeftSideHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftSideHeightForAngular__update' + this.computeHash([]), () => this.getLeftSideHeightForAngular__update())
        )).then(__v => this.getLeftSideHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftSideHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftSideHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRightInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getRightInputWidthForAngular__CachedResult: string = undefined;
    public getRightInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightInputWidthForAngular__CachedResult === undefined) {
            this.getRightInputWidthForAngular__CachedResult = null;
            this.getRightInputWidthForAngular__update();
        }
        return this.getRightInputWidthForAngular__CachedResult;
    }

    public getRightInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getRightInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getRightInputWidthForAngular__update' + this.computeHash([]), () => this.getRightInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightInputWidthForAngular__update' + this.computeHash([]), () => this.getRightInputWidthForAngular__update())
        )).then(__v => this.getRightInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRightInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Right run";
        return val_$;
    }

    private getRightInputLabelTextForAngular__CachedResult: string = undefined;
    public getRightInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightInputLabelTextForAngular__CachedResult === undefined) {
            this.getRightInputLabelTextForAngular__CachedResult = null;
            this.getRightInputLabelTextForAngular__update();
        }
        return this.getRightInputLabelTextForAngular__CachedResult;
    }

    public getRightInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getRightInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getRightInputLabelTextForAngular__update' + this.computeHash([]), () => this.getRightInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightInputLabelTextForAngular__update' + this.computeHash([]), () => this.getRightInputLabelTextForAngular__update())
        )).then(__v => this.getRightInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getRightInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.choices((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getRightInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getRightInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightInputOptionsForAngular__CachedResult === undefined) {
            this.getRightInputOptionsForAngular__CachedResult = null;
            this.getRightInputOptionsForAngular__update();
        }
        return this.getRightInputOptionsForAngular__CachedResult;
    }

    public getRightInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getRightInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getRightInputOptionsForAngular__update' + this.computeHash([]), () => this.getRightInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightInputOptionsForAngular__update' + this.computeHash([]), () => this.getRightInputOptionsForAngular__update())
        )).then(__v => this.getRightInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getRightInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getRightInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getRightInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRightId(__regObsToDomainObj, __regObsToStateVar), "_rightId");
        return val_$;
    }

    private getRightInputEntryForAngular__CachedResult: string = undefined;
    public getRightInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightInputEntryForAngular__CachedResult === undefined) {
            this.getRightInputEntryForAngular__CachedResult = null;
            this.getRightInputEntryForAngular__update();
        }
        return this.getRightInputEntryForAngular__CachedResult;
    }

    public getRightInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getRightInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getRightInputEntryForAngular__update' + this.computeHash([]), () => this.getRightInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightInputEntryForAngular__update' + this.computeHash([]), () => this.getRightInputEntryForAngular__update())
        )).then(__v => this.getRightInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertRightInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setRightInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertRightInputEntry(conv_val_$);
        this.setRightId(val_$);
    }

    public getRightValuesRun(rightRun: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(rightRun);
        if (false){
            return null;
        }
        const val_$: Simulation = rightRun;
        return val_$;
    }

    private getRightValuesRunForAngular__CachedResult: ManyKeysMap<any, Simulation> = new ManyKeysMap()
    public getRightValuesRunForAngular__ChangeDetection(rightRun: Simulation): Simulation {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightValuesRunForAngular__CachedResult.get([rightRun.getGemId()]) === undefined) {
            this.getRightValuesRunForAngular__CachedResult.set([rightRun.getGemId()], null);
            this.getRightValuesRunForAngular__update(rightRun);
        }
        return this.getRightValuesRunForAngular__CachedResult.get([rightRun.getGemId()]);
    }

    public getRightValuesRunForAngular__update(rightRun: Simulation): void {
        
        Promise.resolve(this.getRightValuesRunForAngular(rightRun,
            this.createDomainObserverRegisterFunction('getRightValuesRunForAngular__update' + this.computeHash([rightRun]), () => this.getRightValuesRunForAngular__update(rightRun)),
            this.createStateVarObserverRegisterFunction('getRightValuesRunForAngular__update' + this.computeHash([rightRun]), () => this.getRightValuesRunForAngular__update(rightRun))
        )).then(__v => this.getRightValuesRunForAngular__CachedResult.set([rightRun.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRightValuesRunForAngular(rightRun: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(rightRun);
        return __regObsToDomainObj(this.getRightValuesRun(rightRun, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.chosen((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToStateVar(this.getRightId(__regObsToDomainObj, __regObsToStateVar), "_rightId"), __regObsToDomainObj, __regObsToStateVar)));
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

    public getRightPlaceHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRightPlaceHeightForAngular__CachedResult: string = undefined;
    public getRightPlaceHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightPlaceHeightForAngular__CachedResult === undefined) {
            this.getRightPlaceHeightForAngular__CachedResult = null;
            this.getRightPlaceHeightForAngular__update();
        }
        return this.getRightPlaceHeightForAngular__CachedResult;
    }

    public getRightPlaceHeightForAngular__update(): void {
        
        Promise.resolve(this.getRightPlaceHeightForAngular(
            this.createDomainObserverRegisterFunction('getRightPlaceHeightForAngular__update' + this.computeHash([]), () => this.getRightPlaceHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightPlaceHeightForAngular__update' + this.computeHash([]), () => this.getRightPlaceHeightForAngular__update())
        )).then(__v => this.getRightPlaceHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightPlaceHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightPlaceHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRightNoneValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "No run chosen";
        return val_$;
    }

    private getRightNoneValueForAngular__CachedResult: string = undefined;
    public getRightNoneValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightNoneValueForAngular__CachedResult === undefined) {
            this.getRightNoneValueForAngular__CachedResult = null;
            this.getRightNoneValueForAngular__update();
        }
        return this.getRightNoneValueForAngular__CachedResult;
    }

    public getRightNoneValueForAngular__update(): void {
        
        Promise.resolve(this.getRightNoneValueForAngular(
            this.createDomainObserverRegisterFunction('getRightNoneValueForAngular__update' + this.computeHash([]), () => this.getRightNoneValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightNoneValueForAngular__update' + this.computeHash([]), () => this.getRightNoneValueForAngular__update())
        )).then(__v => this.getRightNoneValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightNoneValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightNoneValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRightNoneHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRightNoneHeightForAngular__CachedResult: string = undefined;
    public getRightNoneHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightNoneHeightForAngular__CachedResult === undefined) {
            this.getRightNoneHeightForAngular__CachedResult = null;
            this.getRightNoneHeightForAngular__update();
        }
        return this.getRightNoneHeightForAngular__CachedResult;
    }

    public getRightNoneHeightForAngular__update(): void {
        
        Promise.resolve(this.getRightNoneHeightForAngular(
            this.createDomainObserverRegisterFunction('getRightNoneHeightForAngular__update' + this.computeHash([]), () => this.getRightNoneHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightNoneHeightForAngular__update' + this.computeHash([]), () => this.getRightNoneHeightForAngular__update())
        )).then(__v => this.getRightNoneHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightNoneHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightNoneHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isMissing((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToStateVar(this.getRightId(__regObsToDomainObj, __regObsToStateVar), "_rightId"), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getGuard3ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard3Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRightSideWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "28rem";
        return val_$;
    }

    private getRightSideWidthForAngular__CachedResult: string = undefined;
    public getRightSideWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightSideWidthForAngular__CachedResult === undefined) {
            this.getRightSideWidthForAngular__CachedResult = null;
            this.getRightSideWidthForAngular__update();
        }
        return this.getRightSideWidthForAngular__CachedResult;
    }

    public getRightSideWidthForAngular__update(): void {
        
        Promise.resolve(this.getRightSideWidthForAngular(
            this.createDomainObserverRegisterFunction('getRightSideWidthForAngular__update' + this.computeHash([]), () => this.getRightSideWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightSideWidthForAngular__update' + this.computeHash([]), () => this.getRightSideWidthForAngular__update())
        )).then(__v => this.getRightSideWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightSideWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightSideWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRightSideRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getRightSideRowGapForAngular__CachedResult: string = undefined;
    public getRightSideRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightSideRowGapForAngular__CachedResult === undefined) {
            this.getRightSideRowGapForAngular__CachedResult = null;
            this.getRightSideRowGapForAngular__update();
        }
        return this.getRightSideRowGapForAngular__CachedResult;
    }

    public getRightSideRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRightSideRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRightSideRowGapForAngular__update' + this.computeHash([]), () => this.getRightSideRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightSideRowGapForAngular__update' + this.computeHash([]), () => this.getRightSideRowGapForAngular__update())
        )).then(__v => this.getRightSideRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightSideRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightSideRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRightSideHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRightSideHeightForAngular__CachedResult: string = undefined;
    public getRightSideHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightSideHeightForAngular__CachedResult === undefined) {
            this.getRightSideHeightForAngular__CachedResult = null;
            this.getRightSideHeightForAngular__update();
        }
        return this.getRightSideHeightForAngular__CachedResult;
    }

    public getRightSideHeightForAngular__update(): void {
        
        Promise.resolve(this.getRightSideHeightForAngular(
            this.createDomainObserverRegisterFunction('getRightSideHeightForAngular__update' + this.computeHash([]), () => this.getRightSideHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightSideHeightForAngular__update' + this.computeHash([]), () => this.getRightSideHeightForAngular__update())
        )).then(__v => this.getRightSideHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightSideHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightSideHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSidesColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "24px";
        return val_$;
    }

    private getSidesColGapForAngular__CachedResult: string = undefined;
    public getSidesColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSidesColGapForAngular__CachedResult === undefined) {
            this.getSidesColGapForAngular__CachedResult = null;
            this.getSidesColGapForAngular__update();
        }
        return this.getSidesColGapForAngular__CachedResult;
    }

    public getSidesColGapForAngular__update(): void {
        
        Promise.resolve(this.getSidesColGapForAngular(
            this.createDomainObserverRegisterFunction('getSidesColGapForAngular__update' + this.computeHash([]), () => this.getSidesColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSidesColGapForAngular__update' + this.computeHash([]), () => this.getSidesColGapForAngular__update())
        )).then(__v => this.getSidesColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSidesColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSidesColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSidesRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "24px";
        return val_$;
    }

    private getSidesRowGapForAngular__CachedResult: string = undefined;
    public getSidesRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSidesRowGapForAngular__CachedResult === undefined) {
            this.getSidesRowGapForAngular__CachedResult = null;
            this.getSidesRowGapForAngular__update();
        }
        return this.getSidesRowGapForAngular__CachedResult;
    }

    public getSidesRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSidesRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSidesRowGapForAngular__update' + this.computeHash([]), () => this.getSidesRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSidesRowGapForAngular__update' + this.computeHash([]), () => this.getSidesRowGapForAngular__update())
        )).then(__v => this.getSidesRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSidesRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSidesRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSidesWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getSidesWrapForAngular__CachedResult: string = undefined;
    public getSidesWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSidesWrapForAngular__CachedResult === undefined) {
            this.getSidesWrapForAngular__CachedResult = null;
            this.getSidesWrapForAngular__update();
        }
        return this.getSidesWrapForAngular__CachedResult;
    }

    public getSidesWrapForAngular__update(): void {
        
        Promise.resolve(this.getSidesWrapForAngular(
            this.createDomainObserverRegisterFunction('getSidesWrapForAngular__update' + this.computeHash([]), () => this.getSidesWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSidesWrapForAngular__update' + this.computeHash([]), () => this.getSidesWrapForAngular__update())
        )).then(__v => this.getSidesWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSidesWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSidesWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSidesHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSidesHeightForAngular__CachedResult: string = undefined;
    public getSidesHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSidesHeightForAngular__CachedResult === undefined) {
            this.getSidesHeightForAngular__CachedResult = null;
            this.getSidesHeightForAngular__update();
        }
        return this.getSidesHeightForAngular__CachedResult;
    }

    public getSidesHeightForAngular__update(): void {
        
        Promise.resolve(this.getSidesHeightForAngular(
            this.createDomainObserverRegisterFunction('getSidesHeightForAngular__update' + this.computeHash([]), () => this.getSidesHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSidesHeightForAngular__update' + this.computeHash([]), () => this.getSidesHeightForAngular__update())
        )).then(__v => this.getSidesHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSidesHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSidesHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBoardColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBoardColumnHeightForAngular__CachedResult: string = undefined;
    public getBoardColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoardColumnHeightForAngular__CachedResult === undefined) {
            this.getBoardColumnHeightForAngular__CachedResult = null;
            this.getBoardColumnHeightForAngular__update();
        }
        return this.getBoardColumnHeightForAngular__CachedResult;
    }

    public getBoardColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getBoardColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getBoardColumnHeightForAngular__update' + this.computeHash([]), () => this.getBoardColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBoardColumnHeightForAngular__update' + this.computeHash([]), () => this.getBoardColumnHeightForAngular__update())
        )).then(__v => this.getBoardColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBoardColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBoardColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt0Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.chosen((await GemListUtil.toArraySync((await this.getSimulations()))), this.getLeftId())));
            for(let index = 0; index < array.length; index++) {
                let leftRun = array[index];
                {
                }
            }
        }
    }

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.chosen((await GemListUtil.toArraySync((await this.getSimulations()))), this.getRightId())));
            for(let index = 0; index < array.length; index++) {
                let rightRun = array[index];
                {
                }
            }
        }
    }

    async initRightId() {
        if (!this._rightIdSetExternally){
            this.setRightId("");
        }
        await this.initIt0Iterable();
        await this.initIt2Iterable();
    }

    async initLeftId() {
        if (!this._leftIdSetExternally){
            this.setLeftId("");
        }
        await this.initRightId();
    }

    async initSimulations() {
        if (!this._simulationsSetExternally){
            this.setSimulationsInternal((await GemListUtil.toArraySync((await DtpsManager.getSimulationList()))));
        }
        await this.initLeftId();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSimulations();
    }

    public destroy() {
    }
}
ComparisonBoardTOP["__class"] = "gui.simulation.ComparisonBoardTOP";



