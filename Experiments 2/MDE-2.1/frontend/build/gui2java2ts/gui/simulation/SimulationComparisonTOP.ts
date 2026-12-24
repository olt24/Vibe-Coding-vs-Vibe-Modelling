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

    /*private*/ _leftId: string;

    _leftIdSetExternally: boolean;

    /*private*/ _rightId: string;

    _rightIdSetExternally: boolean;

    /*private*/ _leftExpanded: boolean;

    _leftExpandedSetExternally: boolean;

    /*private*/ _rightExpanded: boolean;

    _rightExpandedSetExternally: boolean;

    public constructor() {
        super();
        if (this._simulations === undefined) { this._simulations = null; }
        this._simulationsSetExternally = false;
        if (this._leftId === undefined) { this._leftId = null; }
        this._leftIdSetExternally = false;
        if (this._rightId === undefined) { this._rightId = null; }
        this._rightIdSetExternally = false;
        if (this._leftExpanded === undefined) { this._leftExpanded = null; }
        this._leftExpandedSetExternally = false;
        if (this._rightExpanded === undefined) { this._rightExpanded = null; }
        this._rightExpandedSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_leftId", "gui.simulation.SimulationComparison" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_rightId", "gui.simulation.SimulationComparison" + this.uniqueIdentifier);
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

    public isLeftExpanded(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._leftExpanded;
    }

    private isLeftExpandedForAngular__CachedResult: boolean = undefined;
    public isLeftExpandedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isLeftExpandedForAngular__CachedResult === undefined) {
            this.isLeftExpandedForAngular__CachedResult = null;
            this.isLeftExpandedForAngular__update();
        }
        return this.isLeftExpandedForAngular__CachedResult;
    }

    public isLeftExpandedForAngular__update(): void {
        
        Promise.resolve(this.isLeftExpandedForAngular(
            this.createDomainObserverRegisterFunction('isLeftExpandedForAngular__update' + this.computeHash([]), () => this.isLeftExpandedForAngular__update()),
            this.createStateVarObserverRegisterFunction('isLeftExpandedForAngular__update' + this.computeHash([]), () => this.isLeftExpandedForAngular__update())
        )).then(__v => this.isLeftExpandedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isLeftExpandedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isLeftExpanded(__regObsToDomainObj, __regObsToStateVar), "_leftExpanded");
    }

    public notifyLeftExpandedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_leftExpanded", "gui.simulation.SimulationComparison" + this.uniqueIdentifier);
        this.isLeftExpandedForAngular__update();
    }

    public setLeftExpanded(val: boolean) {
        this._leftExpandedSetExternally = true;
        this._leftExpanded = val;
        this.notifyLeftExpandedObservers();
    }

    setLeftExpandedInternal(val: boolean) {
        this._leftExpanded = val;
    }

    public isRightExpanded(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._rightExpanded;
    }

    private isRightExpandedForAngular__CachedResult: boolean = undefined;
    public isRightExpandedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isRightExpandedForAngular__CachedResult === undefined) {
            this.isRightExpandedForAngular__CachedResult = null;
            this.isRightExpandedForAngular__update();
        }
        return this.isRightExpandedForAngular__CachedResult;
    }

    public isRightExpandedForAngular__update(): void {
        
        Promise.resolve(this.isRightExpandedForAngular(
            this.createDomainObserverRegisterFunction('isRightExpandedForAngular__update' + this.computeHash([]), () => this.isRightExpandedForAngular__update()),
            this.createStateVarObserverRegisterFunction('isRightExpandedForAngular__update' + this.computeHash([]), () => this.isRightExpandedForAngular__update())
        )).then(__v => this.isRightExpandedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isRightExpandedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isRightExpanded(__regObsToDomainObj, __regObsToStateVar), "_rightExpanded");
    }

    public notifyRightExpandedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_rightExpanded", "gui.simulation.SimulationComparison" + this.uniqueIdentifier);
        this.isRightExpandedForAngular__update();
    }

    public setRightExpanded(val: boolean) {
        this._rightExpandedSetExternally = true;
        this._rightExpanded = val;
        this.notifyRightExpandedObservers();
    }

    setRightExpandedInternal(val: boolean) {
        this._rightExpanded = val;
    }

    public getPageHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation Comparison";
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

    public async getLeftOptions(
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
        const val_$: string = "Left run";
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

    public getLeftChoiceWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "20rem";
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

    public async getLeftChoiceOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getLeftOptions(__regObsToDomainObj, __regObsToStateVar)));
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
        const val_$: string = __regObsToStateVar(this.getLeftId(__regObsToDomainObj, __regObsToStateVar), "_leftId");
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
        this.setLeftId(val_$);
    }

    public async getRightOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getRightChoiceLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Right run";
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

    public getRightChoiceWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "20rem";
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

    public async getRightChoiceOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getRightOptions(__regObsToDomainObj, __regObsToStateVar)));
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
        const val_$: string = __regObsToStateVar(this.getRightId(__regObsToDomainObj, __regObsToStateVar), "_rightId");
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
        this.setRightId(val_$);
    }

    public getChooseRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getChooseRowColGapForAngular__CachedResult: string = undefined;
    public getChooseRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChooseRowColGapForAngular__CachedResult === undefined) {
            this.getChooseRowColGapForAngular__CachedResult = null;
            this.getChooseRowColGapForAngular__update();
        }
        return this.getChooseRowColGapForAngular__CachedResult;
    }

    public getChooseRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getChooseRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getChooseRowColGapForAngular__update' + this.computeHash([]), () => this.getChooseRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChooseRowColGapForAngular__update' + this.computeHash([]), () => this.getChooseRowColGapForAngular__update())
        )).then(__v => this.getChooseRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChooseRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChooseRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChooseRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getChooseRowRowGapForAngular__CachedResult: string = undefined;
    public getChooseRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChooseRowRowGapForAngular__CachedResult === undefined) {
            this.getChooseRowRowGapForAngular__CachedResult = null;
            this.getChooseRowRowGapForAngular__update();
        }
        return this.getChooseRowRowGapForAngular__CachedResult;
    }

    public getChooseRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getChooseRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getChooseRowRowGapForAngular__update' + this.computeHash([]), () => this.getChooseRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChooseRowRowGapForAngular__update' + this.computeHash([]), () => this.getChooseRowRowGapForAngular__update())
        )).then(__v => this.getChooseRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChooseRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChooseRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChooseRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getChooseRowWrapForAngular__CachedResult: string = undefined;
    public getChooseRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChooseRowWrapForAngular__CachedResult === undefined) {
            this.getChooseRowWrapForAngular__CachedResult = null;
            this.getChooseRowWrapForAngular__update();
        }
        return this.getChooseRowWrapForAngular__CachedResult;
    }

    public getChooseRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getChooseRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getChooseRowWrapForAngular__update' + this.computeHash([]), () => this.getChooseRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChooseRowWrapForAngular__update' + this.computeHash([]), () => this.getChooseRowWrapForAngular__update())
        )).then(__v => this.getChooseRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChooseRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChooseRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChooseRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getChooseRowHeightForAngular__CachedResult: string = undefined;
    public getChooseRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChooseRowHeightForAngular__CachedResult === undefined) {
            this.getChooseRowHeightForAngular__CachedResult = null;
            this.getChooseRowHeightForAngular__update();
        }
        return this.getChooseRowHeightForAngular__CachedResult;
    }

    public getChooseRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getChooseRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getChooseRowHeightForAngular__update' + this.computeHash([]), () => this.getChooseRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChooseRowHeightForAngular__update' + this.computeHash([]), () => this.getChooseRowHeightForAngular__update())
        )).then(__v => this.getChooseRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChooseRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChooseRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRowLabels(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return null;
    }

    public getRowLabelValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = label;
        return val_$;
    }

    private getRowLabelValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowLabelValueForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowLabelValueForAngular__CachedResult.get([label]) === undefined) {
            this.getRowLabelValueForAngular__CachedResult.set([label], null);
            this.getRowLabelValueForAngular__update(label);
        }
        return this.getRowLabelValueForAngular__CachedResult.get([label]);
    }

    public getRowLabelValueForAngular__update(label: string): void {
        
        Promise.resolve(this.getRowLabelValueForAngular(label,
            this.createDomainObserverRegisterFunction('getRowLabelValueForAngular__update' + this.computeHash([label]), () => this.getRowLabelValueForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getRowLabelValueForAngular__update' + this.computeHash([label]), () => this.getRowLabelValueForAngular__update(label))
        )).then(__v => this.getRowLabelValueForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getRowLabelValueForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowLabelValue(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowLabelWeight(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getRowLabelWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowLabelWeightForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowLabelWeightForAngular__CachedResult.get([label]) === undefined) {
            this.getRowLabelWeightForAngular__CachedResult.set([label], null);
            this.getRowLabelWeightForAngular__update(label);
        }
        return this.getRowLabelWeightForAngular__CachedResult.get([label]);
    }

    public getRowLabelWeightForAngular__update(label: string): void {
        
        Promise.resolve(this.getRowLabelWeightForAngular(label,
            this.createDomainObserverRegisterFunction('getRowLabelWeightForAngular__update' + this.computeHash([label]), () => this.getRowLabelWeightForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getRowLabelWeightForAngular__update' + this.computeHash([label]), () => this.getRowLabelWeightForAngular__update(label))
        )).then(__v => this.getRowLabelWeightForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getRowLabelWeightForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowLabelWeight(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowLabelWidth(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "20rem";
        return val_$;
    }

    private getRowLabelWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowLabelWidthForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowLabelWidthForAngular__CachedResult.get([label]) === undefined) {
            this.getRowLabelWidthForAngular__CachedResult.set([label], null);
            this.getRowLabelWidthForAngular__update(label);
        }
        return this.getRowLabelWidthForAngular__CachedResult.get([label]);
    }

    public getRowLabelWidthForAngular__update(label: string): void {
        
        Promise.resolve(this.getRowLabelWidthForAngular(label,
            this.createDomainObserverRegisterFunction('getRowLabelWidthForAngular__update' + this.computeHash([label]), () => this.getRowLabelWidthForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getRowLabelWidthForAngular__update' + this.computeHash([label]), () => this.getRowLabelWidthForAngular__update(label))
        )).then(__v => this.getRowLabelWidthForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getRowLabelWidthForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowLabelWidth(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowLabelHeight(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRowLabelHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowLabelHeightForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowLabelHeightForAngular__CachedResult.get([label]) === undefined) {
            this.getRowLabelHeightForAngular__CachedResult.set([label], null);
            this.getRowLabelHeightForAngular__update(label);
        }
        return this.getRowLabelHeightForAngular__CachedResult.get([label]);
    }

    public getRowLabelHeightForAngular__update(label: string): void {
        
        Promise.resolve(this.getRowLabelHeightForAngular(label,
            this.createDomainObserverRegisterFunction('getRowLabelHeightForAngular__update' + this.computeHash([label]), () => this.getRowLabelHeightForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getRowLabelHeightForAngular__update' + this.computeHash([label]), () => this.getRowLabelHeightForAngular__update(label))
        )).then(__v => this.getRowLabelHeightForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getRowLabelHeightForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowLabelHeight(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getLeftValue(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getLeftValueValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getLeftValue(label, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLeftValueValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getLeftValueValueForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftValueValueForAngular__CachedResult.get([label]) === undefined) {
            this.getLeftValueValueForAngular__CachedResult.set([label], null);
            this.getLeftValueValueForAngular__update(label);
        }
        return this.getLeftValueValueForAngular__CachedResult.get([label]);
    }

    public getLeftValueValueForAngular__update(label: string): void {
        
        Promise.resolve(this.getLeftValueValueForAngular(label,
            this.createDomainObserverRegisterFunction('getLeftValueValueForAngular__update' + this.computeHash([label]), () => this.getLeftValueValueForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getLeftValueValueForAngular__update' + this.computeHash([label]), () => this.getLeftValueValueForAngular__update(label))
        )).then(__v => this.getLeftValueValueForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ async getLeftValueValueForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getLeftValueValue(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getLeftValueWidth(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getLeftValueWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getLeftValueWidthForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftValueWidthForAngular__CachedResult.get([label]) === undefined) {
            this.getLeftValueWidthForAngular__CachedResult.set([label], null);
            this.getLeftValueWidthForAngular__update(label);
        }
        return this.getLeftValueWidthForAngular__CachedResult.get([label]);
    }

    public getLeftValueWidthForAngular__update(label: string): void {
        
        Promise.resolve(this.getLeftValueWidthForAngular(label,
            this.createDomainObserverRegisterFunction('getLeftValueWidthForAngular__update' + this.computeHash([label]), () => this.getLeftValueWidthForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getLeftValueWidthForAngular__update' + this.computeHash([label]), () => this.getLeftValueWidthForAngular__update(label))
        )).then(__v => this.getLeftValueWidthForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getLeftValueWidthForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftValueWidth(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getLeftValueHeight(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLeftValueHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getLeftValueHeightForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftValueHeightForAngular__CachedResult.get([label]) === undefined) {
            this.getLeftValueHeightForAngular__CachedResult.set([label], null);
            this.getLeftValueHeightForAngular__update(label);
        }
        return this.getLeftValueHeightForAngular__CachedResult.get([label]);
    }

    public getLeftValueHeightForAngular__update(label: string): void {
        
        Promise.resolve(this.getLeftValueHeightForAngular(label,
            this.createDomainObserverRegisterFunction('getLeftValueHeightForAngular__update' + this.computeHash([label]), () => this.getLeftValueHeightForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getLeftValueHeightForAngular__update' + this.computeHash([label]), () => this.getLeftValueHeightForAngular__update(label))
        )).then(__v => this.getLeftValueHeightForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getLeftValueHeightForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftValueHeight(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getRightValue(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getRightValueValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getRightValue(label, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRightValueValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRightValueValueForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightValueValueForAngular__CachedResult.get([label]) === undefined) {
            this.getRightValueValueForAngular__CachedResult.set([label], null);
            this.getRightValueValueForAngular__update(label);
        }
        return this.getRightValueValueForAngular__CachedResult.get([label]);
    }

    public getRightValueValueForAngular__update(label: string): void {
        
        Promise.resolve(this.getRightValueValueForAngular(label,
            this.createDomainObserverRegisterFunction('getRightValueValueForAngular__update' + this.computeHash([label]), () => this.getRightValueValueForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getRightValueValueForAngular__update' + this.computeHash([label]), () => this.getRightValueValueForAngular__update(label))
        )).then(__v => this.getRightValueValueForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ async getRightValueValueForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getRightValueValue(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRightValueWidth(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getRightValueWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRightValueWidthForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightValueWidthForAngular__CachedResult.get([label]) === undefined) {
            this.getRightValueWidthForAngular__CachedResult.set([label], null);
            this.getRightValueWidthForAngular__update(label);
        }
        return this.getRightValueWidthForAngular__CachedResult.get([label]);
    }

    public getRightValueWidthForAngular__update(label: string): void {
        
        Promise.resolve(this.getRightValueWidthForAngular(label,
            this.createDomainObserverRegisterFunction('getRightValueWidthForAngular__update' + this.computeHash([label]), () => this.getRightValueWidthForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getRightValueWidthForAngular__update' + this.computeHash([label]), () => this.getRightValueWidthForAngular__update(label))
        )).then(__v => this.getRightValueWidthForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getRightValueWidthForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightValueWidth(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRightValueHeight(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRightValueHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRightValueHeightForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightValueHeightForAngular__CachedResult.get([label]) === undefined) {
            this.getRightValueHeightForAngular__CachedResult.set([label], null);
            this.getRightValueHeightForAngular__update(label);
        }
        return this.getRightValueHeightForAngular__CachedResult.get([label]);
    }

    public getRightValueHeightForAngular__update(label: string): void {
        
        Promise.resolve(this.getRightValueHeightForAngular(label,
            this.createDomainObserverRegisterFunction('getRightValueHeightForAngular__update' + this.computeHash([label]), () => this.getRightValueHeightForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getRightValueHeightForAngular__update' + this.computeHash([label]), () => this.getRightValueHeightForAngular__update(label))
        )).then(__v => this.getRightValueHeightForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getRightValueHeightForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightValueHeight(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getComparisonRowColGap(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getComparisonRowColGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getComparisonRowColGapForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getComparisonRowColGapForAngular__CachedResult.get([label]) === undefined) {
            this.getComparisonRowColGapForAngular__CachedResult.set([label], null);
            this.getComparisonRowColGapForAngular__update(label);
        }
        return this.getComparisonRowColGapForAngular__CachedResult.get([label]);
    }

    public getComparisonRowColGapForAngular__update(label: string): void {
        
        Promise.resolve(this.getComparisonRowColGapForAngular(label,
            this.createDomainObserverRegisterFunction('getComparisonRowColGapForAngular__update' + this.computeHash([label]), () => this.getComparisonRowColGapForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getComparisonRowColGapForAngular__update' + this.computeHash([label]), () => this.getComparisonRowColGapForAngular__update(label))
        )).then(__v => this.getComparisonRowColGapForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getComparisonRowColGapForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getComparisonRowColGap(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getComparisonRowHeight(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getComparisonRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getComparisonRowHeightForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getComparisonRowHeightForAngular__CachedResult.get([label]) === undefined) {
            this.getComparisonRowHeightForAngular__CachedResult.set([label], null);
            this.getComparisonRowHeightForAngular__update(label);
        }
        return this.getComparisonRowHeightForAngular__CachedResult.get([label]);
    }

    public getComparisonRowHeightForAngular__update(label: string): void {
        
        Promise.resolve(this.getComparisonRowHeightForAngular(label,
            this.createDomainObserverRegisterFunction('getComparisonRowHeightForAngular__update' + this.computeHash([label]), () => this.getComparisonRowHeightForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getComparisonRowHeightForAngular__update' + this.computeHash([label]), () => this.getComparisonRowHeightForAngular__update(label))
        )).then(__v => this.getComparisonRowHeightForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getComparisonRowHeightForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getComparisonRowHeight(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getRowLabels(__regObsToDomainObj, __regObsToStateVar)));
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

    public getComparisonRowsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getComparisonRowsRowGapForAngular__CachedResult: string = undefined;
    public getComparisonRowsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getComparisonRowsRowGapForAngular__CachedResult === undefined) {
            this.getComparisonRowsRowGapForAngular__CachedResult = null;
            this.getComparisonRowsRowGapForAngular__update();
        }
        return this.getComparisonRowsRowGapForAngular__CachedResult;
    }

    public getComparisonRowsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getComparisonRowsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getComparisonRowsRowGapForAngular__update' + this.computeHash([]), () => this.getComparisonRowsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getComparisonRowsRowGapForAngular__update' + this.computeHash([]), () => this.getComparisonRowsRowGapForAngular__update())
        )).then(__v => this.getComparisonRowsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getComparisonRowsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getComparisonRowsRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getComparisonRowsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getComparisonRowsHeightForAngular__CachedResult: string = undefined;
    public getComparisonRowsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getComparisonRowsHeightForAngular__CachedResult === undefined) {
            this.getComparisonRowsHeightForAngular__CachedResult = null;
            this.getComparisonRowsHeightForAngular__update();
        }
        return this.getComparisonRowsHeightForAngular__CachedResult;
    }

    public getComparisonRowsHeightForAngular__update(): void {
        
        Promise.resolve(this.getComparisonRowsHeightForAngular(
            this.createDomainObserverRegisterFunction('getComparisonRowsHeightForAngular__update' + this.computeHash([]), () => this.getComparisonRowsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getComparisonRowsHeightForAngular__update' + this.computeHash([]), () => this.getComparisonRowsHeightForAngular__update())
        )).then(__v => this.getComparisonRowsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getComparisonRowsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getComparisonRowsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public leftToggleText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public toggleLeft(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getLeftToggleLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.leftToggleText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLeftToggleLabelForAngular__CachedResult: string = undefined;
    public getLeftToggleLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftToggleLabelForAngular__CachedResult === undefined) {
            this.getLeftToggleLabelForAngular__CachedResult = null;
            this.getLeftToggleLabelForAngular__update();
        }
        return this.getLeftToggleLabelForAngular__CachedResult;
    }

    public getLeftToggleLabelForAngular__update(): void {
        
        Promise.resolve(this.getLeftToggleLabelForAngular(
            this.createDomainObserverRegisterFunction('getLeftToggleLabelForAngular__update' + this.computeHash([]), () => this.getLeftToggleLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftToggleLabelForAngular__update' + this.computeHash([]), () => this.getLeftToggleLabelForAngular__update())
        )).then(__v => this.getLeftToggleLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftToggleLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftToggleLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public leftToggleLeftClick(event_$: void) {
        if (this.toggleLeft() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.toggleLeft());
        }
    }

    public rightToggleText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public toggleRight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getRightToggleLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.rightToggleText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRightToggleLabelForAngular__CachedResult: string = undefined;
    public getRightToggleLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightToggleLabelForAngular__CachedResult === undefined) {
            this.getRightToggleLabelForAngular__CachedResult = null;
            this.getRightToggleLabelForAngular__update();
        }
        return this.getRightToggleLabelForAngular__CachedResult;
    }

    public getRightToggleLabelForAngular__update(): void {
        
        Promise.resolve(this.getRightToggleLabelForAngular(
            this.createDomainObserverRegisterFunction('getRightToggleLabelForAngular__update' + this.computeHash([]), () => this.getRightToggleLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightToggleLabelForAngular__update' + this.computeHash([]), () => this.getRightToggleLabelForAngular__update())
        )).then(__v => this.getRightToggleLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightToggleLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightToggleLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public rightToggleLeftClick(event_$: void) {
        if (this.toggleRight() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.toggleRight());
        }
    }

    public getToggleRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getToggleRowColGapForAngular__CachedResult: string = undefined;
    public getToggleRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getToggleRowColGapForAngular__CachedResult === undefined) {
            this.getToggleRowColGapForAngular__CachedResult = null;
            this.getToggleRowColGapForAngular__update();
        }
        return this.getToggleRowColGapForAngular__CachedResult;
    }

    public getToggleRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getToggleRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getToggleRowColGapForAngular__update' + this.computeHash([]), () => this.getToggleRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getToggleRowColGapForAngular__update' + this.computeHash([]), () => this.getToggleRowColGapForAngular__update())
        )).then(__v => this.getToggleRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getToggleRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getToggleRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getToggleRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getToggleRowHeightForAngular__CachedResult: string = undefined;
    public getToggleRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getToggleRowHeightForAngular__CachedResult === undefined) {
            this.getToggleRowHeightForAngular__CachedResult = null;
            this.getToggleRowHeightForAngular__update();
        }
        return this.getToggleRowHeightForAngular__CachedResult;
    }

    public getToggleRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getToggleRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getToggleRowHeightForAngular__update' + this.computeHash([]), () => this.getToggleRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getToggleRowHeightForAngular__update' + this.computeHash([]), () => this.getToggleRowHeightForAngular__update())
        )).then(__v => this.getToggleRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getToggleRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getToggleRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getLeftExpandedRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return null;
    }

    public getLeftMachineResultsRun(openLeft: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(openLeft);
        if (false){
            return null;
        }
        const val_$: Simulation = openLeft;
        return val_$;
    }

    private getLeftMachineResultsRunForAngular__CachedResult: ManyKeysMap<any, Simulation> = new ManyKeysMap()
    public getLeftMachineResultsRunForAngular__ChangeDetection(openLeft: Simulation): Simulation {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftMachineResultsRunForAngular__CachedResult.get([openLeft.getGemId()]) === undefined) {
            this.getLeftMachineResultsRunForAngular__CachedResult.set([openLeft.getGemId()], null);
            this.getLeftMachineResultsRunForAngular__update(openLeft);
        }
        return this.getLeftMachineResultsRunForAngular__CachedResult.get([openLeft.getGemId()]);
    }

    public getLeftMachineResultsRunForAngular__update(openLeft: Simulation): void {
        
        Promise.resolve(this.getLeftMachineResultsRunForAngular(openLeft,
            this.createDomainObserverRegisterFunction('getLeftMachineResultsRunForAngular__update' + this.computeHash([openLeft]), () => this.getLeftMachineResultsRunForAngular__update(openLeft)),
            this.createStateVarObserverRegisterFunction('getLeftMachineResultsRunForAngular__update' + this.computeHash([openLeft]), () => this.getLeftMachineResultsRunForAngular__update(openLeft))
        )).then(__v => this.getLeftMachineResultsRunForAngular__CachedResult.set([openLeft.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getLeftMachineResultsRunForAngular(openLeft: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(openLeft);
        return __regObsToDomainObj(this.getLeftMachineResultsRun(openLeft, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getLeftExpandedRuns(__regObsToDomainObj, __regObsToStateVar)));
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

    public getLeftMachinesRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getLeftMachinesRowGapForAngular__CachedResult: string = undefined;
    public getLeftMachinesRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftMachinesRowGapForAngular__CachedResult === undefined) {
            this.getLeftMachinesRowGapForAngular__CachedResult = null;
            this.getLeftMachinesRowGapForAngular__update();
        }
        return this.getLeftMachinesRowGapForAngular__CachedResult;
    }

    public getLeftMachinesRowGapForAngular__update(): void {
        
        Promise.resolve(this.getLeftMachinesRowGapForAngular(
            this.createDomainObserverRegisterFunction('getLeftMachinesRowGapForAngular__update' + this.computeHash([]), () => this.getLeftMachinesRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftMachinesRowGapForAngular__update' + this.computeHash([]), () => this.getLeftMachinesRowGapForAngular__update())
        )).then(__v => this.getLeftMachinesRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftMachinesRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftMachinesRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLeftMachinesHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLeftMachinesHeightForAngular__CachedResult: string = undefined;
    public getLeftMachinesHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeftMachinesHeightForAngular__CachedResult === undefined) {
            this.getLeftMachinesHeightForAngular__CachedResult = null;
            this.getLeftMachinesHeightForAngular__update();
        }
        return this.getLeftMachinesHeightForAngular__CachedResult;
    }

    public getLeftMachinesHeightForAngular__update(): void {
        
        Promise.resolve(this.getLeftMachinesHeightForAngular(
            this.createDomainObserverRegisterFunction('getLeftMachinesHeightForAngular__update' + this.computeHash([]), () => this.getLeftMachinesHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeftMachinesHeightForAngular__update' + this.computeHash([]), () => this.getLeftMachinesHeightForAngular__update())
        )).then(__v => this.getLeftMachinesHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeftMachinesHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeftMachinesHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getRightExpandedRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return null;
    }

    public getRightMachineResultsRun(openRight: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(openRight);
        if (false){
            return null;
        }
        const val_$: Simulation = openRight;
        return val_$;
    }

    private getRightMachineResultsRunForAngular__CachedResult: ManyKeysMap<any, Simulation> = new ManyKeysMap()
    public getRightMachineResultsRunForAngular__ChangeDetection(openRight: Simulation): Simulation {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightMachineResultsRunForAngular__CachedResult.get([openRight.getGemId()]) === undefined) {
            this.getRightMachineResultsRunForAngular__CachedResult.set([openRight.getGemId()], null);
            this.getRightMachineResultsRunForAngular__update(openRight);
        }
        return this.getRightMachineResultsRunForAngular__CachedResult.get([openRight.getGemId()]);
    }

    public getRightMachineResultsRunForAngular__update(openRight: Simulation): void {
        
        Promise.resolve(this.getRightMachineResultsRunForAngular(openRight,
            this.createDomainObserverRegisterFunction('getRightMachineResultsRunForAngular__update' + this.computeHash([openRight]), () => this.getRightMachineResultsRunForAngular__update(openRight)),
            this.createStateVarObserverRegisterFunction('getRightMachineResultsRunForAngular__update' + this.computeHash([openRight]), () => this.getRightMachineResultsRunForAngular__update(openRight))
        )).then(__v => this.getRightMachineResultsRunForAngular__CachedResult.set([openRight.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRightMachineResultsRunForAngular(openRight: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(openRight);
        return __regObsToDomainObj(this.getRightMachineResultsRun(openRight, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getRightExpandedRuns(__regObsToDomainObj, __regObsToStateVar)));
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

    public getRightMachinesRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getRightMachinesRowGapForAngular__CachedResult: string = undefined;
    public getRightMachinesRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightMachinesRowGapForAngular__CachedResult === undefined) {
            this.getRightMachinesRowGapForAngular__CachedResult = null;
            this.getRightMachinesRowGapForAngular__update();
        }
        return this.getRightMachinesRowGapForAngular__CachedResult;
    }

    public getRightMachinesRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRightMachinesRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRightMachinesRowGapForAngular__update' + this.computeHash([]), () => this.getRightMachinesRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightMachinesRowGapForAngular__update' + this.computeHash([]), () => this.getRightMachinesRowGapForAngular__update())
        )).then(__v => this.getRightMachinesRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightMachinesRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightMachinesRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRightMachinesHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRightMachinesHeightForAngular__CachedResult: string = undefined;
    public getRightMachinesHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRightMachinesHeightForAngular__CachedResult === undefined) {
            this.getRightMachinesHeightForAngular__CachedResult = null;
            this.getRightMachinesHeightForAngular__update();
        }
        return this.getRightMachinesHeightForAngular__CachedResult;
    }

    public getRightMachinesHeightForAngular__update(): void {
        
        Promise.resolve(this.getRightMachinesHeightForAngular(
            this.createDomainObserverRegisterFunction('getRightMachinesHeightForAngular__update' + this.computeHash([]), () => this.getRightMachinesHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRightMachinesHeightForAngular__update' + this.computeHash([]), () => this.getRightMachinesHeightForAngular__update())
        )).then(__v => this.getRightMachinesHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRightMachinesHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRightMachinesHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getRowLabels()));
            for(let index = 0; index < array.length; index++) {
                let label = array[index];
                {
                }
            }
        }
    }

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getLeftExpandedRuns()));
            for(let index = 0; index < array.length; index++) {
                let openLeft = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getRightExpandedRuns()));
            for(let index = 0; index < array.length; index++) {
                let openRight = array[index];
                {
                }
            }
        }
    }

    async initRightExpanded() {
        if (!this._rightExpandedSetExternally){
        }
        await this.initIt1Iterable();
        await this.initIt2Iterable();
        await this.initIt3Iterable();
    }

    async initLeftExpanded() {
        if (!this._leftExpandedSetExternally){
        }
        await this.initRightExpanded();
    }

    async initRightId() {
        if (!this._rightIdSetExternally){
        }
        await this.initLeftExpanded();
    }

    async initLeftId() {
        if (!this._leftIdSetExternally){
        }
        await this.initRightId();
    }

    async initSimulations() {
        if (!this._simulationsSetExternally){
            await this.setSimulationsInternal((await GemListUtil.toArraySync((await DtpsManager.getSimulationList()))));
        }
        await this.initLeftId();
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




