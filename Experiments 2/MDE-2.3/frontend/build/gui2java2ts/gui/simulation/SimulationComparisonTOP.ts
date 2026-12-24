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
export abstract class SimulationComparisonTOP extends EmptyDtpsObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SimulationComparisonTOP.nextId++;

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
            let hash: number = SimulationComparisonTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.SimulationComparison" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.SimulationComparison" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _simulations: Array<Simulation>;

    _simulationsSetExternally: boolean;

    /*private*/ _leftRun: string;

    _leftRunSetExternally: boolean;

    /*private*/ _rightRun: string;

    _rightRunSetExternally: boolean;

    public constructor() {
        super();
        if (this._simulations === undefined) { this._simulations = null; }
        this._simulationsSetExternally = false;
        if (this._leftRun === undefined) { this._leftRun = null; }
        this._leftRunSetExternally = false;
        if (this._rightRun === undefined) { this._rightRun = null; }
        this._rightRunSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulations", "gui.simulation.SimulationComparison" + this.uniqueIdentifier);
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

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getLeftRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._leftRun;
    }

    private getLeftRunForAngular__CachedResult: string = undefined;
    public getLeftRunForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftRunForAngular__CachedResult === undefined) {
            this.getLeftRunForAngular__CachedResult = null;
            this.getLeftRunForAngular__update();
        }
        return this.getLeftRunForAngular__CachedResult;
    }

    public getLeftRunForAngular__update(): void {
        
        Promise.resolve(this.getLeftRunForAngular(
            this.createDomainObserverRegisterFunction('getLeftRunForAngular__update' + this.computeHash([]), () => this.getLeftRunForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftRunForAngular__update' + this.computeHash([]), () => this.getLeftRunForAngular__update())
        )).then(__v => this.getLeftRunForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftRunForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getLeftRun(__regObsToDomainObj, __regObsToStateVar), "_leftRun");
    }

    public notifyLeftRunObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_leftRun", "gui.simulation.SimulationComparison" + this.uniqueIdentifier);
        this.getLeftRunForAngular__update();
    }

    public setLeftRun(val: string) {
        this._leftRunSetExternally = true;
        this._leftRun = val;
        this.notifyLeftRunObservers();
    }

    setLeftRunInternal(val: string) {
        this._leftRun = val;
    }

    public getRightRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._rightRun;
    }

    private getRightRunForAngular__CachedResult: string = undefined;
    public getRightRunForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightRunForAngular__CachedResult === undefined) {
            this.getRightRunForAngular__CachedResult = null;
            this.getRightRunForAngular__update();
        }
        return this.getRightRunForAngular__CachedResult;
    }

    public getRightRunForAngular__update(): void {
        
        Promise.resolve(this.getRightRunForAngular(
            this.createDomainObserverRegisterFunction('getRightRunForAngular__update' + this.computeHash([]), () => this.getRightRunForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightRunForAngular__update' + this.computeHash([]), () => this.getRightRunForAngular__update())
        )).then(__v => this.getRightRunForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightRunForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getRightRun(__regObsToDomainObj, __regObsToStateVar), "_rightRun");
    }

    public notifyRightRunObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_rightRun", "gui.simulation.SimulationComparison" + this.uniqueIdentifier);
        this.getRightRunForAngular__update();
    }

    public setRightRun(val: string) {
        this._rightRunSetExternally = true;
        this._rightRun = val;
        this.notifyRightRunObservers();
    }

    setRightRunInternal(val: string) {
        this._rightRun = val;
    }

    public async getRunOptions(val_$_$0: Array<Simulation>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getLeftChoiceLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "First run";
        return val_$;
    }

    private getLeftChoiceLabelTextForAngular__CachedResult: string = undefined;
    public getLeftChoiceLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftChoiceLabelTextForAngular__CachedResult === undefined) {
            this.getLeftChoiceLabelTextForAngular__CachedResult = null;
            this.getLeftChoiceLabelTextForAngular__update();
        }
        return this.getLeftChoiceLabelTextForAngular__CachedResult;
    }

    public getLeftChoiceLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getLeftChoiceLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getLeftChoiceLabelTextForAngular__update' + this.computeHash([]), () => this.getLeftChoiceLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftChoiceLabelTextForAngular__update' + this.computeHash([]), () => this.getLeftChoiceLabelTextForAngular__update())
        )).then(__v => this.getLeftChoiceLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftChoiceLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftChoiceLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getLeftChoiceOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getRunOptions((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getLeftChoiceOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getLeftChoiceOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftChoiceOptionsForAngular__CachedResult === undefined) {
            this.getLeftChoiceOptionsForAngular__CachedResult = null;
            this.getLeftChoiceOptionsForAngular__update();
        }
        return this.getLeftChoiceOptionsForAngular__CachedResult;
    }

    public getLeftChoiceOptionsForAngular__update(): void {
        
        Promise.resolve(this.getLeftChoiceOptionsForAngular(
            this.createDomainObserverRegisterFunction('getLeftChoiceOptionsForAngular__update' + this.computeHash([]), () => this.getLeftChoiceOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftChoiceOptionsForAngular__update' + this.computeHash([]), () => this.getLeftChoiceOptionsForAngular__update())
        )).then(__v => this.getLeftChoiceOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLeftChoiceOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getLeftChoiceOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLeftChoiceEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getLeftRun(__regObsToDomainObj, __regObsToStateVar), "_leftRun");
        return val_$;
    }

    private getLeftChoiceEntryForAngular__CachedResult: string = undefined;
    public getLeftChoiceEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftChoiceEntryForAngular__CachedResult === undefined) {
            this.getLeftChoiceEntryForAngular__CachedResult = null;
            this.getLeftChoiceEntryForAngular__update();
        }
        return this.getLeftChoiceEntryForAngular__CachedResult;
    }

    public getLeftChoiceEntryForAngular__update(): void {
        
        Promise.resolve(this.getLeftChoiceEntryForAngular(
            this.createDomainObserverRegisterFunction('getLeftChoiceEntryForAngular__update' + this.computeHash([]), () => this.getLeftChoiceEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftChoiceEntryForAngular__update' + this.computeHash([]), () => this.getLeftChoiceEntryForAngular__update())
        )).then(__v => this.getLeftChoiceEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftChoiceEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftChoiceEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertLeftChoiceEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setLeftChoiceEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertLeftChoiceEntry(conv_val_$);
        this.setLeftRun(val_$);
    }

    public getLeftChoiceWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "32ch";
        return val_$;
    }

    private getLeftChoiceWidthForAngular__CachedResult: string = undefined;
    public getLeftChoiceWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftChoiceWidthForAngular__CachedResult === undefined) {
            this.getLeftChoiceWidthForAngular__CachedResult = null;
            this.getLeftChoiceWidthForAngular__update();
        }
        return this.getLeftChoiceWidthForAngular__CachedResult;
    }

    public getLeftChoiceWidthForAngular__update(): void {
        
        Promise.resolve(this.getLeftChoiceWidthForAngular(
            this.createDomainObserverRegisterFunction('getLeftChoiceWidthForAngular__update' + this.computeHash([]), () => this.getLeftChoiceWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftChoiceWidthForAngular__update' + this.computeHash([]), () => this.getLeftChoiceWidthForAngular__update())
        )).then(__v => this.getLeftChoiceWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftChoiceWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftChoiceWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getChosen(val_$_$0: Array<Simulation>, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return null;
    }

    public getComparisonSide2Run(left: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(left);
        if (false){
            return null;
        }
        const val_$: Simulation = left;
        return val_$;
    }

    private getComparisonSide2RunForAngular__CachedResult: ManyKeysMap<any, Simulation> = new ManyKeysMap()
    public getComparisonSide2RunForAngular__ChangeDetection(left: Simulation): Simulation {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getComparisonSide2RunForAngular__CachedResult.get([left.getGemId()]) === undefined) {
            this.getComparisonSide2RunForAngular__CachedResult.set([left.getGemId()], null);
            this.getComparisonSide2RunForAngular__update(left);
        }
        return this.getComparisonSide2RunForAngular__CachedResult.get([left.getGemId()]);
    }

    public getComparisonSide2RunForAngular__update(left: Simulation): void {
        
        Promise.resolve(this.getComparisonSide2RunForAngular(left,
            this.createDomainObserverRegisterFunction('getComparisonSide2RunForAngular__update' + this.computeHash([left]), () => this.getComparisonSide2RunForAngular__update(left)),
            this.createStateVarObserverRegisterFunction('getComparisonSide2RunForAngular__update' + this.computeHash([left]), () => this.getComparisonSide2RunForAngular__update(left))
        )).then(__v => this.getComparisonSide2RunForAngular__CachedResult.set([left.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getComparisonSide2RunForAngular(left: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(left);
        return __regObsToDomainObj(this.getComparisonSide2Run(left, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getChosen((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToStateVar(this.getLeftRun(__regObsToDomainObj, __regObsToStateVar), "_leftRun"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt1IterableForAngular__CachedResult: Array<Simulation> = undefined;
    public getIt1IterableForAngular__ChangeDetection(): Array<Simulation> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(__regObsToDomainObj, __regObsToStateVar)))));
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

    public getLeftColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLeftColumnHeightForAngular__CachedResult: string = undefined;
    public getLeftColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftColumnHeightForAngular__CachedResult === undefined) {
            this.getLeftColumnHeightForAngular__CachedResult = null;
            this.getLeftColumnHeightForAngular__update();
        }
        return this.getLeftColumnHeightForAngular__CachedResult;
    }

    public getLeftColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getLeftColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getLeftColumnHeightForAngular__update' + this.computeHash([]), () => this.getLeftColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftColumnHeightForAngular__update' + this.computeHash([]), () => this.getLeftColumnHeightForAngular__update())
        )).then(__v => this.getLeftColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLeftColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.75rem";
        return val_$;
    }

    private getLeftColumnRowGapForAngular__CachedResult: string = undefined;
    public getLeftColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftColumnRowGapForAngular__CachedResult === undefined) {
            this.getLeftColumnRowGapForAngular__CachedResult = null;
            this.getLeftColumnRowGapForAngular__update();
        }
        return this.getLeftColumnRowGapForAngular__CachedResult;
    }

    public getLeftColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getLeftColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getLeftColumnRowGapForAngular__update' + this.computeHash([]), () => this.getLeftColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftColumnRowGapForAngular__update' + this.computeHash([]), () => this.getLeftColumnRowGapForAngular__update())
        )).then(__v => this.getLeftColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRightChoiceLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Second run";
        return val_$;
    }

    private getRightChoiceLabelTextForAngular__CachedResult: string = undefined;
    public getRightChoiceLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightChoiceLabelTextForAngular__CachedResult === undefined) {
            this.getRightChoiceLabelTextForAngular__CachedResult = null;
            this.getRightChoiceLabelTextForAngular__update();
        }
        return this.getRightChoiceLabelTextForAngular__CachedResult;
    }

    public getRightChoiceLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getRightChoiceLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getRightChoiceLabelTextForAngular__update' + this.computeHash([]), () => this.getRightChoiceLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightChoiceLabelTextForAngular__update' + this.computeHash([]), () => this.getRightChoiceLabelTextForAngular__update())
        )).then(__v => this.getRightChoiceLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightChoiceLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightChoiceLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getRightChoiceOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getRunOptions((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getRightChoiceOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getRightChoiceOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightChoiceOptionsForAngular__CachedResult === undefined) {
            this.getRightChoiceOptionsForAngular__CachedResult = null;
            this.getRightChoiceOptionsForAngular__update();
        }
        return this.getRightChoiceOptionsForAngular__CachedResult;
    }

    public getRightChoiceOptionsForAngular__update(): void {
        
        Promise.resolve(this.getRightChoiceOptionsForAngular(
            this.createDomainObserverRegisterFunction('getRightChoiceOptionsForAngular__update' + this.computeHash([]), () => this.getRightChoiceOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightChoiceOptionsForAngular__update' + this.computeHash([]), () => this.getRightChoiceOptionsForAngular__update())
        )).then(__v => this.getRightChoiceOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getRightChoiceOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getRightChoiceOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getRightChoiceEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRightRun(__regObsToDomainObj, __regObsToStateVar), "_rightRun");
        return val_$;
    }

    private getRightChoiceEntryForAngular__CachedResult: string = undefined;
    public getRightChoiceEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightChoiceEntryForAngular__CachedResult === undefined) {
            this.getRightChoiceEntryForAngular__CachedResult = null;
            this.getRightChoiceEntryForAngular__update();
        }
        return this.getRightChoiceEntryForAngular__CachedResult;
    }

    public getRightChoiceEntryForAngular__update(): void {
        
        Promise.resolve(this.getRightChoiceEntryForAngular(
            this.createDomainObserverRegisterFunction('getRightChoiceEntryForAngular__update' + this.computeHash([]), () => this.getRightChoiceEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightChoiceEntryForAngular__update' + this.computeHash([]), () => this.getRightChoiceEntryForAngular__update())
        )).then(__v => this.getRightChoiceEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightChoiceEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightChoiceEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertRightChoiceEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setRightChoiceEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertRightChoiceEntry(conv_val_$);
        this.setRightRun(val_$);
    }

    public getRightChoiceWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "32ch";
        return val_$;
    }

    private getRightChoiceWidthForAngular__CachedResult: string = undefined;
    public getRightChoiceWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightChoiceWidthForAngular__CachedResult === undefined) {
            this.getRightChoiceWidthForAngular__CachedResult = null;
            this.getRightChoiceWidthForAngular__update();
        }
        return this.getRightChoiceWidthForAngular__CachedResult;
    }

    public getRightChoiceWidthForAngular__update(): void {
        
        Promise.resolve(this.getRightChoiceWidthForAngular(
            this.createDomainObserverRegisterFunction('getRightChoiceWidthForAngular__update' + this.computeHash([]), () => this.getRightChoiceWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightChoiceWidthForAngular__update' + this.computeHash([]), () => this.getRightChoiceWidthForAngular__update())
        )).then(__v => this.getRightChoiceWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightChoiceWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightChoiceWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getComparisonSide4Run(right: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(right);
        if (false){
            return null;
        }
        const val_$: Simulation = right;
        return val_$;
    }

    private getComparisonSide4RunForAngular__CachedResult: ManyKeysMap<any, Simulation> = new ManyKeysMap()
    public getComparisonSide4RunForAngular__ChangeDetection(right: Simulation): Simulation {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getComparisonSide4RunForAngular__CachedResult.get([right.getGemId()]) === undefined) {
            this.getComparisonSide4RunForAngular__CachedResult.set([right.getGemId()], null);
            this.getComparisonSide4RunForAngular__update(right);
        }
        return this.getComparisonSide4RunForAngular__CachedResult.get([right.getGemId()]);
    }

    public getComparisonSide4RunForAngular__update(right: Simulation): void {
        
        Promise.resolve(this.getComparisonSide4RunForAngular(right,
            this.createDomainObserverRegisterFunction('getComparisonSide4RunForAngular__update' + this.computeHash([right]), () => this.getComparisonSide4RunForAngular__update(right)),
            this.createStateVarObserverRegisterFunction('getComparisonSide4RunForAngular__update' + this.computeHash([right]), () => this.getComparisonSide4RunForAngular__update(right))
        )).then(__v => this.getComparisonSide4RunForAngular__CachedResult.set([right.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getComparisonSide4RunForAngular(right: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(right);
        return __regObsToDomainObj(this.getComparisonSide4Run(right, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getChosen((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToStateVar(this.getRightRun(__regObsToDomainObj, __regObsToStateVar), "_rightRun"), __regObsToDomainObj, __regObsToStateVar)));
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

    public getRightColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRightColumnHeightForAngular__CachedResult: string = undefined;
    public getRightColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightColumnHeightForAngular__CachedResult === undefined) {
            this.getRightColumnHeightForAngular__CachedResult = null;
            this.getRightColumnHeightForAngular__update();
        }
        return this.getRightColumnHeightForAngular__CachedResult;
    }

    public getRightColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getRightColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getRightColumnHeightForAngular__update' + this.computeHash([]), () => this.getRightColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightColumnHeightForAngular__update' + this.computeHash([]), () => this.getRightColumnHeightForAngular__update())
        )).then(__v => this.getRightColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRightColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.75rem";
        return val_$;
    }

    private getRightColumnRowGapForAngular__CachedResult: string = undefined;
    public getRightColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightColumnRowGapForAngular__CachedResult === undefined) {
            this.getRightColumnRowGapForAngular__CachedResult = null;
            this.getRightColumnRowGapForAngular__update();
        }
        return this.getRightColumnRowGapForAngular__CachedResult;
    }

    public getRightColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRightColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRightColumnRowGapForAngular__update' + this.computeHash([]), () => this.getRightColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightColumnRowGapForAngular__update' + this.computeHash([]), () => this.getRightColumnRowGapForAngular__update())
        )).then(__v => this.getRightColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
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

    public getSidesColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.5rem";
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
        const val_$: string = "1.5rem";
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

    public getNavContainer0Heading(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation comparison";
        return val_$;
    }

    private getNavContainer0HeadingForAngular__CachedResult: string = undefined;
    public getNavContainer0HeadingForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavContainer0HeadingForAngular__CachedResult === undefined) {
            this.getNavContainer0HeadingForAngular__CachedResult = null;
            this.getNavContainer0HeadingForAngular__update();
        }
        return this.getNavContainer0HeadingForAngular__CachedResult;
    }

    public getNavContainer0HeadingForAngular__update(): void {
        
        Promise.resolve(this.getNavContainer0HeadingForAngular(
            this.createDomainObserverRegisterFunction('getNavContainer0HeadingForAngular__update' + this.computeHash([]), () => this.getNavContainer0HeadingForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavContainer0HeadingForAngular__update' + this.computeHash([]), () => this.getNavContainer0HeadingForAngular__update())
        )).then(__v => this.getNavContainer0HeadingForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavContainer0HeadingForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavContainer0Heading(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getChosen((await GemListUtil.toArraySync((await this.getSimulations()))), this.getLeftRun())));
            for(let index = 0; index < array.length; index++) {
                let left = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getChosen((await GemListUtil.toArraySync((await this.getSimulations()))), this.getRightRun())));
            for(let index = 0; index < array.length; index++) {
                let right = array[index];
                {
                }
            }
        }
    }

    async initRightRun() {
        if (!this._rightRunSetExternally){
            this.setRightRun("");
        }
        await this.initIt1Iterable();
        await this.initIt3Iterable();
    }

    async initLeftRun() {
        if (!this._leftRunSetExternally){
            this.setLeftRun("");
        }
        await this.initRightRun();
    }

    async initSimulations() {
        if (!this._simulationsSetExternally){
            this.setSimulationsInternal((await GemListUtil.toArraySync((await DtpsManager.getSimulationList()))));
        }
        await this.initLeftRun();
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
SimulationComparisonTOP["__class"] = "gui.simulation.SimulationComparisonTOP";
SimulationComparisonTOP["__interfaces"] = ["dtps.DtpsObserver"];




