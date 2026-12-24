/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationService } from 'ftdt/SimulationService';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunBannerTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunBannerTOP.nextId++;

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
            let hash: number = RunBannerTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.RunBanner" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.RunBanner" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    /*private*/ _dismissedRunId: number;

    _dismissedRunIdSetExternally: boolean;

    /*private*/ _resultsDialogOpen: boolean;

    _resultsDialogOpenSetExternally: boolean;

    public constructor() {
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._dismissedRunId === undefined) { this._dismissedRunId = null; }
        this._dismissedRunIdSetExternally = false;
        if (this._resultsDialogOpen === undefined) { this._resultsDialogOpen = null; }
        this._resultsDialogOpenSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulationService", "gui.RunBanner" + this.uniqueIdentifier);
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

    public getDismissedRunId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._dismissedRunId;
    }

    private getDismissedRunIdForAngular__CachedResult: number = undefined;
    public getDismissedRunIdForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDismissedRunIdForAngular__CachedResult === undefined) {
            this.getDismissedRunIdForAngular__CachedResult = null;
            this.getDismissedRunIdForAngular__update();
        }
        return this.getDismissedRunIdForAngular__CachedResult;
    }

    public getDismissedRunIdForAngular__update(): void {
        
        Promise.resolve(this.getDismissedRunIdForAngular(
            this.createDomainObserverRegisterFunction('getDismissedRunIdForAngular__update' + this.computeHash([]), () => this.getDismissedRunIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDismissedRunIdForAngular__update' + this.computeHash([]), () => this.getDismissedRunIdForAngular__update())
        )).then(__v => this.getDismissedRunIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDismissedRunIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getDismissedRunId(__regObsToDomainObj, __regObsToStateVar), "_dismissedRunId");
    }

    public notifyDismissedRunIdObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_dismissedRunId", "gui.RunBanner" + this.uniqueIdentifier);
        this.getDismissedRunIdForAngular__update();
    }

    public setDismissedRunId(val: number) {
        this._dismissedRunIdSetExternally = true;
        this._dismissedRunId = val;
        this.notifyDismissedRunIdObservers();
    }

    setDismissedRunIdInternal(val: number) {
        this._dismissedRunId = val;
    }

    public isResultsDialogOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._resultsDialogOpen;
    }

    private isResultsDialogOpenForAngular__CachedResult: boolean = undefined;
    public isResultsDialogOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isResultsDialogOpenForAngular__CachedResult === undefined) {
            this.isResultsDialogOpenForAngular__CachedResult = null;
            this.isResultsDialogOpenForAngular__update();
        }
        return this.isResultsDialogOpenForAngular__CachedResult;
    }

    public isResultsDialogOpenForAngular__update(): void {
        
        Promise.resolve(this.isResultsDialogOpenForAngular(
            this.createDomainObserverRegisterFunction('isResultsDialogOpenForAngular__update' + this.computeHash([]), () => this.isResultsDialogOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isResultsDialogOpenForAngular__update' + this.computeHash([]), () => this.isResultsDialogOpenForAngular__update())
        )).then(__v => this.isResultsDialogOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isResultsDialogOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isResultsDialogOpen(__regObsToDomainObj, __regObsToStateVar), "_resultsDialogOpen");
    }

    public notifyResultsDialogOpenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_resultsDialogOpen", "gui.RunBanner" + this.uniqueIdentifier);
        this.isResultsDialogOpenForAngular__update();
    }

    public setResultsDialogOpen(val: boolean) {
        this._resultsDialogOpenSetExternally = true;
        this._resultsDialogOpen = val;
        this.notifyResultsDialogOpenObservers();
    }

    setResultsDialogOpenInternal(val: boolean) {
        this._resultsDialogOpen = val;
    }

    public isActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getActiveText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getActiveTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getActiveText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getActiveTextValueForAngular__CachedResult: string = undefined;
    public getActiveTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveTextValueForAngular__CachedResult === undefined) {
            this.getActiveTextValueForAngular__CachedResult = null;
            this.getActiveTextValueForAngular__update();
        }
        return this.getActiveTextValueForAngular__CachedResult;
    }

    public getActiveTextValueForAngular__update(): void {
        
        Promise.resolve(this.getActiveTextValueForAngular(
            this.createDomainObserverRegisterFunction('getActiveTextValueForAngular__update' + this.computeHash([]), () => this.getActiveTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActiveTextValueForAngular__update' + this.computeHash([]), () => this.getActiveTextValueForAngular__update())
        )).then(__v => this.getActiveTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActiveTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActiveTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBannerProgressSimulationService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        if (false){
            return null;
        }
        const val_$: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        return val_$;
    }

    private getBannerProgressSimulationServiceForAngular__CachedResult: SimulationService = undefined;
    public getBannerProgressSimulationServiceForAngular__ChangeDetection(): SimulationService {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBannerProgressSimulationServiceForAngular__CachedResult === undefined) {
            this.getBannerProgressSimulationServiceForAngular__CachedResult = null;
            this.getBannerProgressSimulationServiceForAngular__update();
        }
        return this.getBannerProgressSimulationServiceForAngular__CachedResult;
    }

    public getBannerProgressSimulationServiceForAngular__update(): void {
        
        Promise.resolve(this.getBannerProgressSimulationServiceForAngular(
            this.createDomainObserverRegisterFunction('getBannerProgressSimulationServiceForAngular__update' + this.computeHash([]), () => this.getBannerProgressSimulationServiceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBannerProgressSimulationServiceForAngular__update' + this.computeHash([]), () => this.getBannerProgressSimulationServiceForAngular__update())
        )).then(__v => this.getBannerProgressSimulationServiceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBannerProgressSimulationServiceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return __regObsToDomainObj(this.getBannerProgressSimulationService(__regObsToDomainObj, __regObsToStateVar));
    }

    public getActiveBannerHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getActiveBannerHeightForAngular__CachedResult: string = undefined;
    public getActiveBannerHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveBannerHeightForAngular__CachedResult === undefined) {
            this.getActiveBannerHeightForAngular__CachedResult = null;
            this.getActiveBannerHeightForAngular__update();
        }
        return this.getActiveBannerHeightForAngular__CachedResult;
    }

    public getActiveBannerHeightForAngular__update(): void {
        
        Promise.resolve(this.getActiveBannerHeightForAngular(
            this.createDomainObserverRegisterFunction('getActiveBannerHeightForAngular__update' + this.computeHash([]), () => this.getActiveBannerHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActiveBannerHeightForAngular__update' + this.computeHash([]), () => this.getActiveBannerHeightForAngular__update())
        )).then(__v => this.getActiveBannerHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActiveBannerHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActiveBannerHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isActive(__regObsToDomainObj, __regObsToStateVar);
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

    public isEndedMessageShown(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getEndedText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getEndedTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getEndedText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEndedTextValueForAngular__CachedResult: string = undefined;
    public getEndedTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEndedTextValueForAngular__CachedResult === undefined) {
            this.getEndedTextValueForAngular__CachedResult = null;
            this.getEndedTextValueForAngular__update();
        }
        return this.getEndedTextValueForAngular__CachedResult;
    }

    public getEndedTextValueForAngular__update(): void {
        
        Promise.resolve(this.getEndedTextValueForAngular(
            this.createDomainObserverRegisterFunction('getEndedTextValueForAngular__update' + this.computeHash([]), () => this.getEndedTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEndedTextValueForAngular__update' + this.computeHash([]), () => this.getEndedTextValueForAngular__update())
        )).then(__v => this.getEndedTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEndedTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEndedTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public isOpenResultsAvailable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public openResults(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getOpenResultsButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Open results";
        return val_$;
    }

    private getOpenResultsButtonLabelForAngular__CachedResult: string = undefined;
    public getOpenResultsButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenResultsButtonLabelForAngular__CachedResult === undefined) {
            this.getOpenResultsButtonLabelForAngular__CachedResult = null;
            this.getOpenResultsButtonLabelForAngular__update();
        }
        return this.getOpenResultsButtonLabelForAngular__CachedResult;
    }

    public getOpenResultsButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getOpenResultsButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getOpenResultsButtonLabelForAngular__update' + this.computeHash([]), () => this.getOpenResultsButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenResultsButtonLabelForAngular__update' + this.computeHash([]), () => this.getOpenResultsButtonLabelForAngular__update())
        )).then(__v => this.getOpenResultsButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenResultsButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenResultsButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public openResultsButtonLeftClick(event_$: void) {
        if (this.openResults() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openResults());
        }
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isOpenResultsAvailable(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getGuard2ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard2Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public dismiss(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getDismissButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Dismiss";
        return val_$;
    }

    private getDismissButtonLabelForAngular__CachedResult: string = undefined;
    public getDismissButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDismissButtonLabelForAngular__CachedResult === undefined) {
            this.getDismissButtonLabelForAngular__CachedResult = null;
            this.getDismissButtonLabelForAngular__update();
        }
        return this.getDismissButtonLabelForAngular__CachedResult;
    }

    public getDismissButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getDismissButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getDismissButtonLabelForAngular__update' + this.computeHash([]), () => this.getDismissButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDismissButtonLabelForAngular__update' + this.computeHash([]), () => this.getDismissButtonLabelForAngular__update())
        )).then(__v => this.getDismissButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDismissButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDismissButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public dismissButtonLeftClick(event_$: void) {
        if (this.dismiss() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.dismiss());
        }
    }

    public getEndedBannerHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEndedBannerHeightForAngular__CachedResult: string = undefined;
    public getEndedBannerHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEndedBannerHeightForAngular__CachedResult === undefined) {
            this.getEndedBannerHeightForAngular__CachedResult = null;
            this.getEndedBannerHeightForAngular__update();
        }
        return this.getEndedBannerHeightForAngular__CachedResult;
    }

    public getEndedBannerHeightForAngular__update(): void {
        
        Promise.resolve(this.getEndedBannerHeightForAngular(
            this.createDomainObserverRegisterFunction('getEndedBannerHeightForAngular__update' + this.computeHash([]), () => this.getEndedBannerHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEndedBannerHeightForAngular__update' + this.computeHash([]), () => this.getEndedBannerHeightForAngular__update())
        )).then(__v => this.getEndedBannerHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEndedBannerHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEndedBannerHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isEndedMessageShown(__regObsToDomainObj, __regObsToStateVar);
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

    public getDialogText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDialogTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getDialogText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDialogTextValueForAngular__CachedResult: string = undefined;
    public getDialogTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDialogTextValueForAngular__CachedResult === undefined) {
            this.getDialogTextValueForAngular__CachedResult = null;
            this.getDialogTextValueForAngular__update();
        }
        return this.getDialogTextValueForAngular__CachedResult;
    }

    public getDialogTextValueForAngular__update(): void {
        
        Promise.resolve(this.getDialogTextValueForAngular(
            this.createDomainObserverRegisterFunction('getDialogTextValueForAngular__update' + this.computeHash([]), () => this.getDialogTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDialogTextValueForAngular__update' + this.computeHash([]), () => this.getDialogTextValueForAngular__update())
        )).then(__v => this.getDialogTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDialogTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDialogTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public openResultsFromDialog(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getDialogOpenButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Open results";
        return val_$;
    }

    private getDialogOpenButtonLabelForAngular__CachedResult: string = undefined;
    public getDialogOpenButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDialogOpenButtonLabelForAngular__CachedResult === undefined) {
            this.getDialogOpenButtonLabelForAngular__CachedResult = null;
            this.getDialogOpenButtonLabelForAngular__update();
        }
        return this.getDialogOpenButtonLabelForAngular__CachedResult;
    }

    public getDialogOpenButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getDialogOpenButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getDialogOpenButtonLabelForAngular__update' + this.computeHash([]), () => this.getDialogOpenButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDialogOpenButtonLabelForAngular__update' + this.computeHash([]), () => this.getDialogOpenButtonLabelForAngular__update())
        )).then(__v => this.getDialogOpenButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDialogOpenButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDialogOpenButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public dialogOpenButtonLeftClick(event_$: void) {
        if (this.openResultsFromDialog() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openResultsFromDialog());
        }
    }

    public closeDialog(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getDialogCloseButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Not now";
        return val_$;
    }

    private getDialogCloseButtonLabelForAngular__CachedResult: string = undefined;
    public getDialogCloseButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDialogCloseButtonLabelForAngular__CachedResult === undefined) {
            this.getDialogCloseButtonLabelForAngular__CachedResult = null;
            this.getDialogCloseButtonLabelForAngular__update();
        }
        return this.getDialogCloseButtonLabelForAngular__CachedResult;
    }

    public getDialogCloseButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getDialogCloseButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getDialogCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getDialogCloseButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDialogCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getDialogCloseButtonLabelForAngular__update())
        )).then(__v => this.getDialogCloseButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDialogCloseButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDialogCloseButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public dialogCloseButtonLeftClick(event_$: void) {
        if (this.closeDialog() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.closeDialog());
        }
    }

    public getDialogButtonsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDialogButtonsHeightForAngular__CachedResult: string = undefined;
    public getDialogButtonsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDialogButtonsHeightForAngular__CachedResult === undefined) {
            this.getDialogButtonsHeightForAngular__CachedResult = null;
            this.getDialogButtonsHeightForAngular__update();
        }
        return this.getDialogButtonsHeightForAngular__CachedResult;
    }

    public getDialogButtonsHeightForAngular__update(): void {
        
        Promise.resolve(this.getDialogButtonsHeightForAngular(
            this.createDomainObserverRegisterFunction('getDialogButtonsHeightForAngular__update' + this.computeHash([]), () => this.getDialogButtonsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDialogButtonsHeightForAngular__update' + this.computeHash([]), () => this.getDialogButtonsHeightForAngular__update())
        )).then(__v => this.getDialogButtonsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDialogButtonsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDialogButtonsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemColumn4Height(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getGemColumn4HeightForAngular__CachedResult: string = undefined;
    public getGemColumn4HeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemColumn4HeightForAngular__CachedResult === undefined) {
            this.getGemColumn4HeightForAngular__CachedResult = null;
            this.getGemColumn4HeightForAngular__update();
        }
        return this.getGemColumn4HeightForAngular__CachedResult;
    }

    public getGemColumn4HeightForAngular__update(): void {
        
        Promise.resolve(this.getGemColumn4HeightForAngular(
            this.createDomainObserverRegisterFunction('getGemColumn4HeightForAngular__update' + this.computeHash([]), () => this.getGemColumn4HeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemColumn4HeightForAngular__update' + this.computeHash([]), () => this.getGemColumn4HeightForAngular__update())
        )).then(__v => this.getGemColumn4HeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemColumn4HeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemColumn4Height(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemCard3Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Run finished";
        return val_$;
    }

    private getGemCard3TitleForAngular__CachedResult: string = undefined;
    public getGemCard3TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemCard3TitleForAngular__CachedResult === undefined) {
            this.getGemCard3TitleForAngular__CachedResult = null;
            this.getGemCard3TitleForAngular__update();
        }
        return this.getGemCard3TitleForAngular__CachedResult;
    }

    public getGemCard3TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemCard3TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemCard3TitleForAngular__update' + this.computeHash([]), () => this.getGemCard3TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemCard3TitleForAngular__update' + this.computeHash([]), () => this.getGemCard3TitleForAngular__update())
        )).then(__v => this.getGemCard3TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemCard3TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemCard3Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultsDialogIsOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isResultsDialogOpen(__regObsToDomainObj, __regObsToStateVar), "_resultsDialogOpen");
        return val_$;
    }

    private getResultsDialogIsOpenForAngular__CachedResult: boolean = undefined;
    public getResultsDialogIsOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultsDialogIsOpenForAngular__CachedResult === undefined) {
            this.getResultsDialogIsOpenForAngular__CachedResult = null;
            this.getResultsDialogIsOpenForAngular__update();
        }
        return this.getResultsDialogIsOpenForAngular__CachedResult;
    }

    public getResultsDialogIsOpenForAngular__update(): void {
        
        Promise.resolve(this.getResultsDialogIsOpenForAngular(
            this.createDomainObserverRegisterFunction('getResultsDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getResultsDialogIsOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultsDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getResultsDialogIsOpenForAngular__update())
        )).then(__v => this.getResultsDialogIsOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultsDialogIsOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getResultsDialogIsOpen(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertResultsDialogIsOpen(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setResultsDialogIsOpen(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertResultsDialogIsOpen(conv_val_$);
        this.setResultsDialogOpen(val_$);
    }

    public getBannerColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBannerColumnHeightForAngular__CachedResult: string = undefined;
    public getBannerColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBannerColumnHeightForAngular__CachedResult === undefined) {
            this.getBannerColumnHeightForAngular__CachedResult = null;
            this.getBannerColumnHeightForAngular__update();
        }
        return this.getBannerColumnHeightForAngular__CachedResult;
    }

    public getBannerColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getBannerColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getBannerColumnHeightForAngular__update' + this.computeHash([]), () => this.getBannerColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBannerColumnHeightForAngular__update' + this.computeHash([]), () => this.getBannerColumnHeightForAngular__update())
        )).then(__v => this.getBannerColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBannerColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBannerColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initResultsDialogOpen() {
        if (!this._resultsDialogOpenSetExternally){
            this.setResultsDialogOpen(false);
        }
    }

    initDismissedRunId() {
        if (!this._dismissedRunIdSetExternally){
            this.setDismissedRunId(0);
        }
        this.initResultsDialogOpen();
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        this.initDismissedRunId();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSimulationService();
    }

    public destroy() {
    }
}
RunBannerTOP["__class"] = "gui.RunBannerTOP";



