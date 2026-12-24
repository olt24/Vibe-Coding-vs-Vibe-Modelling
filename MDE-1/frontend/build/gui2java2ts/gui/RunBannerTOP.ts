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

    public constructor() {
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._dismissedRunId === undefined) { this._dismissedRunId = null; }
        this._dismissedRunIdSetExternally = false;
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

    public isBannerActive(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public activeInfo(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getActiveTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.activeInfo(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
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

    public getActiveProgressSimulationService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        if (false){
            return null;
        }
        const val_$: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        return val_$;
    }

    private getActiveProgressSimulationServiceForAngular__CachedResult: SimulationService = undefined;
    public getActiveProgressSimulationServiceForAngular__ChangeDetection(): SimulationService {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveProgressSimulationServiceForAngular__CachedResult === undefined) {
            this.getActiveProgressSimulationServiceForAngular__CachedResult = null;
            this.getActiveProgressSimulationServiceForAngular__update();
        }
        return this.getActiveProgressSimulationServiceForAngular__CachedResult;
    }

    public getActiveProgressSimulationServiceForAngular__update(): void {
        
        Promise.resolve(this.getActiveProgressSimulationServiceForAngular(
            this.createDomainObserverRegisterFunction('getActiveProgressSimulationServiceForAngular__update' + this.computeHash([]), () => this.getActiveProgressSimulationServiceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActiveProgressSimulationServiceForAngular__update' + this.computeHash([]), () => this.getActiveProgressSimulationServiceForAngular__update())
        )).then(__v => this.getActiveProgressSimulationServiceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActiveProgressSimulationServiceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return __regObsToDomainObj(this.getActiveProgressSimulationService(__regObsToDomainObj, __regObsToStateVar));
    }

    public getActiveProgressBarHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getActiveProgressBarHeightForAngular__CachedResult: string = undefined;
    public getActiveProgressBarHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveProgressBarHeightForAngular__CachedResult === undefined) {
            this.getActiveProgressBarHeightForAngular__CachedResult = null;
            this.getActiveProgressBarHeightForAngular__update();
        }
        return this.getActiveProgressBarHeightForAngular__CachedResult;
    }

    public getActiveProgressBarHeightForAngular__update(): void {
        
        Promise.resolve(this.getActiveProgressBarHeightForAngular(
            this.createDomainObserverRegisterFunction('getActiveProgressBarHeightForAngular__update' + this.computeHash([]), () => this.getActiveProgressBarHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActiveProgressBarHeightForAngular__update' + this.computeHash([]), () => this.getActiveProgressBarHeightForAngular__update())
        )).then(__v => this.getActiveProgressBarHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActiveProgressBarHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActiveProgressBarHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getActiveProgressBarWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "300px";
        return val_$;
    }

    private getActiveProgressBarWidthForAngular__CachedResult: string = undefined;
    public getActiveProgressBarWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveProgressBarWidthForAngular__CachedResult === undefined) {
            this.getActiveProgressBarWidthForAngular__CachedResult = null;
            this.getActiveProgressBarWidthForAngular__update();
        }
        return this.getActiveProgressBarWidthForAngular__CachedResult;
    }

    public getActiveProgressBarWidthForAngular__update(): void {
        
        Promise.resolve(this.getActiveProgressBarWidthForAngular(
            this.createDomainObserverRegisterFunction('getActiveProgressBarWidthForAngular__update' + this.computeHash([]), () => this.getActiveProgressBarWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActiveProgressBarWidthForAngular__update' + this.computeHash([]), () => this.getActiveProgressBarWidthForAngular__update())
        )).then(__v => this.getActiveProgressBarWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActiveProgressBarWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActiveProgressBarWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isBannerActive(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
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

    public getBannerActiveHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBannerActiveHeightForAngular__CachedResult: string = undefined;
    public getBannerActiveHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBannerActiveHeightForAngular__CachedResult === undefined) {
            this.getBannerActiveHeightForAngular__CachedResult = null;
            this.getBannerActiveHeightForAngular__update();
        }
        return this.getBannerActiveHeightForAngular__CachedResult;
    }

    public getBannerActiveHeightForAngular__update(): void {
        
        Promise.resolve(this.getBannerActiveHeightForAngular(
            this.createDomainObserverRegisterFunction('getBannerActiveHeightForAngular__update' + this.computeHash([]), () => this.getBannerActiveHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBannerActiveHeightForAngular__update' + this.computeHash([]), () => this.getBannerActiveHeightForAngular__update())
        )).then(__v => this.getBannerActiveHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBannerActiveHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBannerActiveHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public isBannerEnded(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public endedInfo(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getEndedTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.endedInfo(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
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

    public openEndedResults(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getOpenResultsLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Open results";
        return val_$;
    }

    private getOpenResultsLabelForAngular__CachedResult: string = undefined;
    public getOpenResultsLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenResultsLabelForAngular__CachedResult === undefined) {
            this.getOpenResultsLabelForAngular__CachedResult = null;
            this.getOpenResultsLabelForAngular__update();
        }
        return this.getOpenResultsLabelForAngular__CachedResult;
    }

    public getOpenResultsLabelForAngular__update(): void {
        
        Promise.resolve(this.getOpenResultsLabelForAngular(
            this.createDomainObserverRegisterFunction('getOpenResultsLabelForAngular__update' + this.computeHash([]), () => this.getOpenResultsLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenResultsLabelForAngular__update' + this.computeHash([]), () => this.getOpenResultsLabelForAngular__update())
        )).then(__v => this.getOpenResultsLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenResultsLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenResultsLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public openResultsLeftClick(event_$: void) {
        if (this.openEndedResults(this.getSimulationService()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openEndedResults(this.getSimulationService()));
        }
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isBannerEnded(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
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

    public getBannerEndedHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBannerEndedHeightForAngular__CachedResult: string = undefined;
    public getBannerEndedHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBannerEndedHeightForAngular__CachedResult === undefined) {
            this.getBannerEndedHeightForAngular__CachedResult = null;
            this.getBannerEndedHeightForAngular__update();
        }
        return this.getBannerEndedHeightForAngular__CachedResult;
    }

    public getBannerEndedHeightForAngular__update(): void {
        
        Promise.resolve(this.getBannerEndedHeightForAngular(
            this.createDomainObserverRegisterFunction('getBannerEndedHeightForAngular__update' + this.computeHash([]), () => this.getBannerEndedHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBannerEndedHeightForAngular__update' + this.computeHash([]), () => this.getBannerEndedHeightForAngular__update())
        )).then(__v => this.getBannerEndedHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBannerEndedHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBannerEndedHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public offerOpen(val_$_$0: SimulationService, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getOfferTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Run ended";
        return val_$;
    }

    private getOfferTitleValueForAngular__CachedResult: string = undefined;
    public getOfferTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferTitleValueForAngular__CachedResult === undefined) {
            this.getOfferTitleValueForAngular__CachedResult = null;
            this.getOfferTitleValueForAngular__update();
        }
        return this.getOfferTitleValueForAngular__CachedResult;
    }

    public getOfferTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getOfferTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getOfferTitleValueForAngular__update' + this.computeHash([]), () => this.getOfferTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferTitleValueForAngular__update' + this.computeHash([]), () => this.getOfferTitleValueForAngular__update())
        )).then(__v => this.getOfferTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOfferTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.endedInfo(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getOfferTextValueForAngular__CachedResult: string = undefined;
    public getOfferTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferTextValueForAngular__CachedResult === undefined) {
            this.getOfferTextValueForAngular__CachedResult = null;
            this.getOfferTextValueForAngular__update();
        }
        return this.getOfferTextValueForAngular__CachedResult;
    }

    public getOfferTextValueForAngular__update(): void {
        
        Promise.resolve(this.getOfferTextValueForAngular(
            this.createDomainObserverRegisterFunction('getOfferTextValueForAngular__update' + this.computeHash([]), () => this.getOfferTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferTextValueForAngular__update' + this.computeHash([]), () => this.getOfferTextValueForAngular__update())
        )).then(__v => this.getOfferTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public openOfferedResults(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getOfferOpenResultsLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Open results";
        return val_$;
    }

    private getOfferOpenResultsLabelForAngular__CachedResult: string = undefined;
    public getOfferOpenResultsLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferOpenResultsLabelForAngular__CachedResult === undefined) {
            this.getOfferOpenResultsLabelForAngular__CachedResult = null;
            this.getOfferOpenResultsLabelForAngular__update();
        }
        return this.getOfferOpenResultsLabelForAngular__CachedResult;
    }

    public getOfferOpenResultsLabelForAngular__update(): void {
        
        Promise.resolve(this.getOfferOpenResultsLabelForAngular(
            this.createDomainObserverRegisterFunction('getOfferOpenResultsLabelForAngular__update' + this.computeHash([]), () => this.getOfferOpenResultsLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferOpenResultsLabelForAngular__update' + this.computeHash([]), () => this.getOfferOpenResultsLabelForAngular__update())
        )).then(__v => this.getOfferOpenResultsLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferOpenResultsLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferOpenResultsLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public offerOpenResultsLeftClick(event_$: void) {
        if (this.openOfferedResults(this.getSimulationService()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openOfferedResults(this.getSimulationService()));
        }
    }

    public dismissOffer(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getOfferCloseLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Close";
        return val_$;
    }

    private getOfferCloseLabelForAngular__CachedResult: string = undefined;
    public getOfferCloseLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferCloseLabelForAngular__CachedResult === undefined) {
            this.getOfferCloseLabelForAngular__CachedResult = null;
            this.getOfferCloseLabelForAngular__update();
        }
        return this.getOfferCloseLabelForAngular__CachedResult;
    }

    public getOfferCloseLabelForAngular__update(): void {
        
        Promise.resolve(this.getOfferCloseLabelForAngular(
            this.createDomainObserverRegisterFunction('getOfferCloseLabelForAngular__update' + this.computeHash([]), () => this.getOfferCloseLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferCloseLabelForAngular__update' + this.computeHash([]), () => this.getOfferCloseLabelForAngular__update())
        )).then(__v => this.getOfferCloseLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferCloseLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferCloseLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public offerCloseLeftClick(event_$: void) {
        if (this.dismissOffer(this.getSimulationService()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.dismissOffer(this.getSimulationService()));
        }
    }

    public getOfferButtonsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getOfferButtonsHeightForAngular__CachedResult: string = undefined;
    public getOfferButtonsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferButtonsHeightForAngular__CachedResult === undefined) {
            this.getOfferButtonsHeightForAngular__CachedResult = null;
            this.getOfferButtonsHeightForAngular__update();
        }
        return this.getOfferButtonsHeightForAngular__CachedResult;
    }

    public getOfferButtonsHeightForAngular__update(): void {
        
        Promise.resolve(this.getOfferButtonsHeightForAngular(
            this.createDomainObserverRegisterFunction('getOfferButtonsHeightForAngular__update' + this.computeHash([]), () => this.getOfferButtonsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferButtonsHeightForAngular__update' + this.computeHash([]), () => this.getOfferButtonsHeightForAngular__update())
        )).then(__v => this.getOfferButtonsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferButtonsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferButtonsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOfferCardWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "40ch";
        return val_$;
    }

    private getOfferCardWidthForAngular__CachedResult: string = undefined;
    public getOfferCardWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferCardWidthForAngular__CachedResult === undefined) {
            this.getOfferCardWidthForAngular__CachedResult = null;
            this.getOfferCardWidthForAngular__update();
        }
        return this.getOfferCardWidthForAngular__CachedResult;
    }

    public getOfferCardWidthForAngular__update(): void {
        
        Promise.resolve(this.getOfferCardWidthForAngular(
            this.createDomainObserverRegisterFunction('getOfferCardWidthForAngular__update' + this.computeHash([]), () => this.getOfferCardWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferCardWidthForAngular__update' + this.computeHash([]), () => this.getOfferCardWidthForAngular__update())
        )).then(__v => this.getOfferCardWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferCardWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferCardWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOfferCardHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getOfferCardHeightForAngular__CachedResult: string = undefined;
    public getOfferCardHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferCardHeightForAngular__CachedResult === undefined) {
            this.getOfferCardHeightForAngular__CachedResult = null;
            this.getOfferCardHeightForAngular__update();
        }
        return this.getOfferCardHeightForAngular__CachedResult;
    }

    public getOfferCardHeightForAngular__update(): void {
        
        Promise.resolve(this.getOfferCardHeightForAngular(
            this.createDomainObserverRegisterFunction('getOfferCardHeightForAngular__update' + this.computeHash([]), () => this.getOfferCardHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferCardHeightForAngular__update' + this.computeHash([]), () => this.getOfferCardHeightForAngular__update())
        )).then(__v => this.getOfferCardHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferCardHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferCardHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.offerOpen(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToStateVar(this.getDismissedRunId(__regObsToDomainObj, __regObsToStateVar), "_dismissedRunId"), __regObsToDomainObj, __regObsToStateVar);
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

    public getOfferOverlayHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getOfferOverlayHeightForAngular__CachedResult: string = undefined;
    public getOfferOverlayHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferOverlayHeightForAngular__CachedResult === undefined) {
            this.getOfferOverlayHeightForAngular__CachedResult = null;
            this.getOfferOverlayHeightForAngular__update();
        }
        return this.getOfferOverlayHeightForAngular__CachedResult;
    }

    public getOfferOverlayHeightForAngular__update(): void {
        
        Promise.resolve(this.getOfferOverlayHeightForAngular(
            this.createDomainObserverRegisterFunction('getOfferOverlayHeightForAngular__update' + this.computeHash([]), () => this.getOfferOverlayHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferOverlayHeightForAngular__update' + this.computeHash([]), () => this.getOfferOverlayHeightForAngular__update())
        )).then(__v => this.getOfferOverlayHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferOverlayHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferOverlayHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunBannerHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunBannerHeightForAngular__CachedResult: string = undefined;
    public getRunBannerHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunBannerHeightForAngular__CachedResult === undefined) {
            this.getRunBannerHeightForAngular__CachedResult = null;
            this.getRunBannerHeightForAngular__update();
        }
        return this.getRunBannerHeightForAngular__CachedResult;
    }

    public getRunBannerHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunBannerHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunBannerHeightForAngular__update' + this.computeHash([]), () => this.getRunBannerHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunBannerHeightForAngular__update' + this.computeHash([]), () => this.getRunBannerHeightForAngular__update())
        )).then(__v => this.getRunBannerHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunBannerHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunBannerHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initDismissedRunId() {
        if (!this._dismissedRunIdSetExternally){
            this.setDismissedRunId(0);
        }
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



