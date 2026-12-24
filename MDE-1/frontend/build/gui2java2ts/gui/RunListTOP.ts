/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { EmptyFtdtObserver } from 'ftdt/EmptyFtdtObserver';
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationRun } from 'ftdt/SimulationRun';
import { SimulationService } from 'ftdt/SimulationService';
import { SimulationRun_subscribeManagerEvents } from 'ftdt/commands/SimulationRun_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunListTOP extends EmptyFtdtObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunListTOP.nextId++;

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
            let hash: number = RunListTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.RunList" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.RunList" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _runs: Array<SimulationRun>;

    _runsSetExternally: boolean;

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    /*private*/ _shown: number;

    _shownSetExternally: boolean;

    public constructor() {
        super();
        if (this._runs === undefined) { this._runs = null; }
        this._runsSetExternally = false;
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._shown === undefined) { this._shown = null; }
        this._shownSetExternally = false;
    }

    public getRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimulationRun> {
        return this._runs;
    }

    private getRunsForAngular__CachedResult: Array<SimulationRun> = undefined;
    public getRunsForAngular__ChangeDetection(): Array<SimulationRun> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunsForAngular__CachedResult === undefined) {
            this.getRunsForAngular__CachedResult = null;
            this.getRunsForAngular__update();
        }
        return this.getRunsForAngular__CachedResult;
    }

    public getRunsForAngular__update(): void {
        
        Promise.resolve(this.getRunsForAngular(
            this.createDomainObserverRegisterFunction('getRunsForAngular__update' + this.computeHash([]), () => this.getRunsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunsForAngular__update' + this.computeHash([]), () => this.getRunsForAngular__update())
        )).then(__v => this.getRunsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getRunsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getRuns(__regObsToDomainObj, __regObsToStateVar)), "_runs"))));
    }

    public notifyRunsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_runs", "gui.RunList" + this.uniqueIdentifier);
        this.getRunsForAngular__update();
    }

    public setRuns(val: Array<SimulationRun>) {
        this._runsSetExternally = true;
        this._runs = val;
        this.notifyRunsObservers();
    }

    setRunsInternal(val: Array<SimulationRun>) {
        this._runs = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulationService", "gui.RunList" + this.uniqueIdentifier);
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

    public getShown(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._shown;
    }

    private getShownForAngular__CachedResult: number = undefined;
    public getShownForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShownForAngular__CachedResult === undefined) {
            this.getShownForAngular__CachedResult = null;
            this.getShownForAngular__update();
        }
        return this.getShownForAngular__CachedResult;
    }

    public getShownForAngular__update(): void {
        
        Promise.resolve(this.getShownForAngular(
            this.createDomainObserverRegisterFunction('getShownForAngular__update' + this.computeHash([]), () => this.getShownForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShownForAngular__update' + this.computeHash([]), () => this.getShownForAngular__update())
        )).then(__v => this.getShownForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShownForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getShown(__regObsToDomainObj, __regObsToStateVar), "_shown");
    }

    public notifyShownObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_shown", "gui.RunList" + this.uniqueIdentifier);
        this.getShownForAngular__update();
    }

    public setShown(val: number) {
        this._shownSetExternally = true;
        this._shown = val;
        this.notifyShownObservers();
    }

    setShownInternal(val: number) {
        this._shown = val;
    }

    public getListTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation runs";
        return val_$;
    }

    private getListTitleValueForAngular__CachedResult: string = undefined;
    public getListTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListTitleValueForAngular__CachedResult === undefined) {
            this.getListTitleValueForAngular__CachedResult = null;
            this.getListTitleValueForAngular__update();
        }
        return this.getListTitleValueForAngular__CachedResult;
    }

    public getListTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getListTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getListTitleValueForAngular__update' + this.computeHash([]), () => this.getListTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListTitleValueForAngular__update' + this.computeHash([]), () => this.getListTitleValueForAngular__update())
        )).then(__v => this.getListTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getListTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public openCompare(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCompareButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Compare runs";
        return val_$;
    }

    private getCompareButtonLabelForAngular__CachedResult: string = undefined;
    public getCompareButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCompareButtonLabelForAngular__CachedResult === undefined) {
            this.getCompareButtonLabelForAngular__CachedResult = null;
            this.getCompareButtonLabelForAngular__update();
        }
        return this.getCompareButtonLabelForAngular__CachedResult;
    }

    public getCompareButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getCompareButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getCompareButtonLabelForAngular__update' + this.computeHash([]), () => this.getCompareButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCompareButtonLabelForAngular__update' + this.computeHash([]), () => this.getCompareButtonLabelForAngular__update())
        )).then(__v => this.getCompareButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCompareButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCompareButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public compareButtonLeftClick(event_$: void) {
        if (this.openCompare() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openCompare());
        }
    }

    public getHeaderNameWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "22ch";
        return val_$;
    }

    private getHeaderNameWidthForAngular__CachedResult: string = undefined;
    public getHeaderNameWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderNameWidthForAngular__CachedResult === undefined) {
            this.getHeaderNameWidthForAngular__CachedResult = null;
            this.getHeaderNameWidthForAngular__update();
        }
        return this.getHeaderNameWidthForAngular__CachedResult;
    }

    public getHeaderNameWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeaderNameWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeaderNameWidthForAngular__update' + this.computeHash([]), () => this.getHeaderNameWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderNameWidthForAngular__update' + this.computeHash([]), () => this.getHeaderNameWidthForAngular__update())
        )).then(__v => this.getHeaderNameWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderNameWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderNameWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Name";
        return val_$;
    }

    private getHeaderNameValueForAngular__CachedResult: string = undefined;
    public getHeaderNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderNameValueForAngular__CachedResult === undefined) {
            this.getHeaderNameValueForAngular__CachedResult = null;
            this.getHeaderNameValueForAngular__update();
        }
        return this.getHeaderNameValueForAngular__CachedResult;
    }

    public getHeaderNameValueForAngular__update(): void {
        
        Promise.resolve(this.getHeaderNameValueForAngular(
            this.createDomainObserverRegisterFunction('getHeaderNameValueForAngular__update' + this.computeHash([]), () => this.getHeaderNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderNameValueForAngular__update' + this.computeHash([]), () => this.getHeaderNameValueForAngular__update())
        )).then(__v => this.getHeaderNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderStartWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "22ch";
        return val_$;
    }

    private getHeaderStartWidthForAngular__CachedResult: string = undefined;
    public getHeaderStartWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderStartWidthForAngular__CachedResult === undefined) {
            this.getHeaderStartWidthForAngular__CachedResult = null;
            this.getHeaderStartWidthForAngular__update();
        }
        return this.getHeaderStartWidthForAngular__CachedResult;
    }

    public getHeaderStartWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeaderStartWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeaderStartWidthForAngular__update' + this.computeHash([]), () => this.getHeaderStartWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderStartWidthForAngular__update' + this.computeHash([]), () => this.getHeaderStartWidthForAngular__update())
        )).then(__v => this.getHeaderStartWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderStartWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderStartWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderStartValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Started";
        return val_$;
    }

    private getHeaderStartValueForAngular__CachedResult: string = undefined;
    public getHeaderStartValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderStartValueForAngular__CachedResult === undefined) {
            this.getHeaderStartValueForAngular__CachedResult = null;
            this.getHeaderStartValueForAngular__update();
        }
        return this.getHeaderStartValueForAngular__CachedResult;
    }

    public getHeaderStartValueForAngular__update(): void {
        
        Promise.resolve(this.getHeaderStartValueForAngular(
            this.createDomainObserverRegisterFunction('getHeaderStartValueForAngular__update' + this.computeHash([]), () => this.getHeaderStartValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderStartValueForAngular__update' + this.computeHash([]), () => this.getHeaderStartValueForAngular__update())
        )).then(__v => this.getHeaderStartValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderStartValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderStartValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderDurationWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16ch";
        return val_$;
    }

    private getHeaderDurationWidthForAngular__CachedResult: string = undefined;
    public getHeaderDurationWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderDurationWidthForAngular__CachedResult === undefined) {
            this.getHeaderDurationWidthForAngular__CachedResult = null;
            this.getHeaderDurationWidthForAngular__update();
        }
        return this.getHeaderDurationWidthForAngular__CachedResult;
    }

    public getHeaderDurationWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeaderDurationWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeaderDurationWidthForAngular__update' + this.computeHash([]), () => this.getHeaderDurationWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderDurationWidthForAngular__update' + this.computeHash([]), () => this.getHeaderDurationWidthForAngular__update())
        )).then(__v => this.getHeaderDurationWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderDurationWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderDurationWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderDurationValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Real duration";
        return val_$;
    }

    private getHeaderDurationValueForAngular__CachedResult: string = undefined;
    public getHeaderDurationValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderDurationValueForAngular__CachedResult === undefined) {
            this.getHeaderDurationValueForAngular__CachedResult = null;
            this.getHeaderDurationValueForAngular__update();
        }
        return this.getHeaderDurationValueForAngular__CachedResult;
    }

    public getHeaderDurationValueForAngular__update(): void {
        
        Promise.resolve(this.getHeaderDurationValueForAngular(
            this.createDomainObserverRegisterFunction('getHeaderDurationValueForAngular__update' + this.computeHash([]), () => this.getHeaderDurationValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderDurationValueForAngular__update' + this.computeHash([]), () => this.getHeaderDurationValueForAngular__update())
        )).then(__v => this.getHeaderDurationValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderDurationValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderDurationValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderSummaryWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "46ch";
        return val_$;
    }

    private getHeaderSummaryWidthForAngular__CachedResult: string = undefined;
    public getHeaderSummaryWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderSummaryWidthForAngular__CachedResult === undefined) {
            this.getHeaderSummaryWidthForAngular__CachedResult = null;
            this.getHeaderSummaryWidthForAngular__update();
        }
        return this.getHeaderSummaryWidthForAngular__CachedResult;
    }

    public getHeaderSummaryWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeaderSummaryWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeaderSummaryWidthForAngular__update' + this.computeHash([]), () => this.getHeaderSummaryWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderSummaryWidthForAngular__update' + this.computeHash([]), () => this.getHeaderSummaryWidthForAngular__update())
        )).then(__v => this.getHeaderSummaryWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderSummaryWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderSummaryWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderSummaryValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Parameters";
        return val_$;
    }

    private getHeaderSummaryValueForAngular__CachedResult: string = undefined;
    public getHeaderSummaryValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderSummaryValueForAngular__CachedResult === undefined) {
            this.getHeaderSummaryValueForAngular__CachedResult = null;
            this.getHeaderSummaryValueForAngular__update();
        }
        return this.getHeaderSummaryValueForAngular__CachedResult;
    }

    public getHeaderSummaryValueForAngular__update(): void {
        
        Promise.resolve(this.getHeaderSummaryValueForAngular(
            this.createDomainObserverRegisterFunction('getHeaderSummaryValueForAngular__update' + this.computeHash([]), () => this.getHeaderSummaryValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderSummaryValueForAngular__update' + this.computeHash([]), () => this.getHeaderSummaryValueForAngular__update())
        )).then(__v => this.getHeaderSummaryValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderSummaryValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderSummaryValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderOpenWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10ch";
        return val_$;
    }

    private getHeaderOpenWidthForAngular__CachedResult: string = undefined;
    public getHeaderOpenWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderOpenWidthForAngular__CachedResult === undefined) {
            this.getHeaderOpenWidthForAngular__CachedResult = null;
            this.getHeaderOpenWidthForAngular__update();
        }
        return this.getHeaderOpenWidthForAngular__CachedResult;
    }

    public getHeaderOpenWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeaderOpenWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeaderOpenWidthForAngular__update' + this.computeHash([]), () => this.getHeaderOpenWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderOpenWidthForAngular__update' + this.computeHash([]), () => this.getHeaderOpenWidthForAngular__update())
        )).then(__v => this.getHeaderOpenWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderOpenWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderOpenWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderOpenValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "";
        return val_$;
    }

    private getHeaderOpenValueForAngular__CachedResult: string = undefined;
    public getHeaderOpenValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderOpenValueForAngular__CachedResult === undefined) {
            this.getHeaderOpenValueForAngular__CachedResult = null;
            this.getHeaderOpenValueForAngular__update();
        }
        return this.getHeaderOpenValueForAngular__CachedResult;
    }

    public getHeaderOpenValueForAngular__update(): void {
        
        Promise.resolve(this.getHeaderOpenValueForAngular(
            this.createDomainObserverRegisterFunction('getHeaderOpenValueForAngular__update' + this.computeHash([]), () => this.getHeaderOpenValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderOpenValueForAngular__update' + this.computeHash([]), () => this.getHeaderOpenValueForAngular__update())
        )).then(__v => this.getHeaderOpenValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderOpenValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderOpenValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getListHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getListHeaderHeightForAngular__CachedResult: string = undefined;
    public getListHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListHeaderHeightForAngular__CachedResult === undefined) {
            this.getListHeaderHeightForAngular__CachedResult = null;
            this.getListHeaderHeightForAngular__update();
        }
        return this.getListHeaderHeightForAngular__CachedResult;
    }

    public getListHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getListHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getListHeaderHeightForAngular__update' + this.computeHash([]), () => this.getListHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListHeaderHeightForAngular__update' + this.computeHash([]), () => this.getListHeaderHeightForAngular__update())
        )).then(__v => this.getListHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getListHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async newestFirst(val_$_$0: Array<SimulationRun>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return null;
    }

    public nameInfo(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowNameWidth(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "22ch";
        return val_$;
    }

    private getRowNameWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowNameWidthForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowNameWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRowNameWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getRowNameWidthForAngular__update(run);
        }
        return this.getRowNameWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRowNameWidthForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRowNameWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getRowNameWidthForAngular__update' + this.computeHash([run]), () => this.getRowNameWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRowNameWidthForAngular__update' + this.computeHash([run]), () => this.getRowNameWidthForAngular__update(run))
        )).then(__v => this.getRowNameWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowNameWidthForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRowNameWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowNameValue(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = this.nameInfo(run, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowNameValueForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowNameValueForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRowNameValueForAngular__CachedResult.set([run.getGemId()], null);
            this.getRowNameValueForAngular__update(run);
        }
        return this.getRowNameValueForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRowNameValueForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRowNameValueForAngular(run,
            this.createDomainObserverRegisterFunction('getRowNameValueForAngular__update' + this.computeHash([run]), () => this.getRowNameValueForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRowNameValueForAngular__update' + this.computeHash([run]), () => this.getRowNameValueForAngular__update(run))
        )).then(__v => this.getRowNameValueForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowNameValueForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRowNameValue(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public startInfo(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowStartWidth(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "22ch";
        return val_$;
    }

    private getRowStartWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowStartWidthForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowStartWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRowStartWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getRowStartWidthForAngular__update(run);
        }
        return this.getRowStartWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRowStartWidthForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRowStartWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getRowStartWidthForAngular__update' + this.computeHash([run]), () => this.getRowStartWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRowStartWidthForAngular__update' + this.computeHash([run]), () => this.getRowStartWidthForAngular__update(run))
        )).then(__v => this.getRowStartWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowStartWidthForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRowStartWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowStartValue(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = this.startInfo(run, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowStartValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowStartValueForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowStartValueForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRowStartValueForAngular__CachedResult.set([run.getGemId()], null);
            this.getRowStartValueForAngular__update(run);
        }
        return this.getRowStartValueForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRowStartValueForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRowStartValueForAngular(run,
            this.createDomainObserverRegisterFunction('getRowStartValueForAngular__update' + this.computeHash([run]), () => this.getRowStartValueForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRowStartValueForAngular__update' + this.computeHash([run]), () => this.getRowStartValueForAngular__update(run))
        )).then(__v => this.getRowStartValueForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowStartValueForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRowStartValue(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public durationInfo(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowDurationWidth(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "16ch";
        return val_$;
    }

    private getRowDurationWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowDurationWidthForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowDurationWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRowDurationWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getRowDurationWidthForAngular__update(run);
        }
        return this.getRowDurationWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRowDurationWidthForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRowDurationWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getRowDurationWidthForAngular__update' + this.computeHash([run]), () => this.getRowDurationWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRowDurationWidthForAngular__update' + this.computeHash([run]), () => this.getRowDurationWidthForAngular__update(run))
        )).then(__v => this.getRowDurationWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowDurationWidthForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRowDurationWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowDurationValue(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = this.durationInfo(run, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowDurationValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowDurationValueForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowDurationValueForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRowDurationValueForAngular__CachedResult.set([run.getGemId()], null);
            this.getRowDurationValueForAngular__update(run);
        }
        return this.getRowDurationValueForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRowDurationValueForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRowDurationValueForAngular(run,
            this.createDomainObserverRegisterFunction('getRowDurationValueForAngular__update' + this.computeHash([run]), () => this.getRowDurationValueForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRowDurationValueForAngular__update' + this.computeHash([run]), () => this.getRowDurationValueForAngular__update(run))
        )).then(__v => this.getRowDurationValueForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowDurationValueForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRowDurationValue(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public async summaryInfo(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowSummaryWidth(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "46ch";
        return val_$;
    }

    private getRowSummaryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowSummaryWidthForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowSummaryWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRowSummaryWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getRowSummaryWidthForAngular__update(run);
        }
        return this.getRowSummaryWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRowSummaryWidthForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRowSummaryWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getRowSummaryWidthForAngular__update' + this.computeHash([run]), () => this.getRowSummaryWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRowSummaryWidthForAngular__update' + this.computeHash([run]), () => this.getRowSummaryWidthForAngular__update(run))
        )).then(__v => this.getRowSummaryWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowSummaryWidthForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRowSummaryWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getRowSummaryValue(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = await this.summaryInfo(run, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowSummaryValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowSummaryValueForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowSummaryValueForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRowSummaryValueForAngular__CachedResult.set([run.getGemId()], null);
            this.getRowSummaryValueForAngular__update(run);
        }
        return this.getRowSummaryValueForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRowSummaryValueForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRowSummaryValueForAngular(run,
            this.createDomainObserverRegisterFunction('getRowSummaryValueForAngular__update' + this.computeHash([run]), () => this.getRowSummaryValueForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRowSummaryValueForAngular__update' + this.computeHash([run]), () => this.getRowSummaryValueForAngular__update(run))
        )).then(__v => this.getRowSummaryValueForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getRowSummaryValueForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        return await this.getRowSummaryValue(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public openRun(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getRowOpenLabel(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "Open";
        return val_$;
    }

    private getRowOpenLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowOpenLabelForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowOpenLabelForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRowOpenLabelForAngular__CachedResult.set([run.getGemId()], null);
            this.getRowOpenLabelForAngular__update(run);
        }
        return this.getRowOpenLabelForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRowOpenLabelForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRowOpenLabelForAngular(run,
            this.createDomainObserverRegisterFunction('getRowOpenLabelForAngular__update' + this.computeHash([run]), () => this.getRowOpenLabelForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRowOpenLabelForAngular__update' + this.computeHash([run]), () => this.getRowOpenLabelForAngular__update(run))
        )).then(__v => this.getRowOpenLabelForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowOpenLabelForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRowOpenLabel(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowOpenWidth(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "10ch";
        return val_$;
    }

    private getRowOpenWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowOpenWidthForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowOpenWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRowOpenWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getRowOpenWidthForAngular__update(run);
        }
        return this.getRowOpenWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRowOpenWidthForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRowOpenWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getRowOpenWidthForAngular__update' + this.computeHash([run]), () => this.getRowOpenWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRowOpenWidthForAngular__update' + this.computeHash([run]), () => this.getRowOpenWidthForAngular__update(run))
        )).then(__v => this.getRowOpenWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowOpenWidthForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRowOpenWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public rowOpenLeftClick(event_$: void, run: SimulationRun) {
        if (this.openRun(run) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openRun(run));
        }
    }

    public getRunRowHeight(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunRowHeightForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunRowHeightForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRunRowHeightForAngular__CachedResult.set([run.getGemId()], null);
            this.getRunRowHeightForAngular__update(run);
        }
        return this.getRunRowHeightForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRunRowHeightForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRunRowHeightForAngular(run,
            this.createDomainObserverRegisterFunction('getRunRowHeightForAngular__update' + this.computeHash([run]), () => this.getRunRowHeightForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRunRowHeightForAngular__update' + this.computeHash([run]), () => this.getRunRowHeightForAngular__update(run))
        )).then(__v => this.getRunRowHeightForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunRowHeightForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRunRowHeight(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.newestFirst((await GemListUtil.toArraySync(__regObsToStateVar((await this.getRuns(__regObsToDomainObj, __regObsToStateVar)), "_runs"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt2IterableForAngular__CachedResult: Array<SimulationRun> = undefined;
    public getIt2IterableForAngular__ChangeDetection(): Array<SimulationRun> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt2Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getRunRowsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunRowsHeightForAngular__CachedResult: string = undefined;
    public getRunRowsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunRowsHeightForAngular__CachedResult === undefined) {
            this.getRunRowsHeightForAngular__CachedResult = null;
            this.getRunRowsHeightForAngular__update();
        }
        return this.getRunRowsHeightForAngular__CachedResult;
    }

    public getRunRowsHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunRowsHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunRowsHeightForAngular__update' + this.computeHash([]), () => this.getRunRowsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunRowsHeightForAngular__update' + this.computeHash([]), () => this.getRunRowsHeightForAngular__update())
        )).then(__v => this.getRunRowsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunRowsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunRowsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public isListEmpty(val_$_$0: Array<SimulationRun>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getNoRunsValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "No runs stored yet";
        return val_$;
    }

    private getNoRunsValueForAngular__CachedResult: string = undefined;
    public getNoRunsValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoRunsValueForAngular__CachedResult === undefined) {
            this.getNoRunsValueForAngular__CachedResult = null;
            this.getNoRunsValueForAngular__update();
        }
        return this.getNoRunsValueForAngular__CachedResult;
    }

    public getNoRunsValueForAngular__update(): void {
        
        Promise.resolve(this.getNoRunsValueForAngular(
            this.createDomainObserverRegisterFunction('getNoRunsValueForAngular__update' + this.computeHash([]), () => this.getNoRunsValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoRunsValueForAngular__update' + this.computeHash([]), () => this.getNoRunsValueForAngular__update())
        )).then(__v => this.getNoRunsValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoRunsValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoRunsValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return this.isListEmpty((await GemListUtil.toArraySync(__regObsToStateVar((await this.getRuns(__regObsToDomainObj, __regObsToStateVar)), "_runs"))), __regObsToDomainObj, __regObsToStateVar);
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

    public getEmptyHintHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEmptyHintHeightForAngular__CachedResult: string = undefined;
    public getEmptyHintHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEmptyHintHeightForAngular__CachedResult === undefined) {
            this.getEmptyHintHeightForAngular__CachedResult = null;
            this.getEmptyHintHeightForAngular__update();
        }
        return this.getEmptyHintHeightForAngular__CachedResult;
    }

    public getEmptyHintHeightForAngular__update(): void {
        
        Promise.resolve(this.getEmptyHintHeightForAngular(
            this.createDomainObserverRegisterFunction('getEmptyHintHeightForAngular__update' + this.computeHash([]), () => this.getEmptyHintHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEmptyHintHeightForAngular__update' + this.computeHash([]), () => this.getEmptyHintHeightForAngular__update())
        )).then(__v => this.getEmptyHintHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEmptyHintHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEmptyHintHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public canShowMore(val_$_$0: Array<SimulationRun>, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public async showMoreRuns(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getShowMoreLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Show more";
        return val_$;
    }

    private getShowMoreLabelForAngular__CachedResult: string = undefined;
    public getShowMoreLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShowMoreLabelForAngular__CachedResult === undefined) {
            this.getShowMoreLabelForAngular__CachedResult = null;
            this.getShowMoreLabelForAngular__update();
        }
        return this.getShowMoreLabelForAngular__CachedResult;
    }

    public getShowMoreLabelForAngular__update(): void {
        
        Promise.resolve(this.getShowMoreLabelForAngular(
            this.createDomainObserverRegisterFunction('getShowMoreLabelForAngular__update' + this.computeHash([]), () => this.getShowMoreLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShowMoreLabelForAngular__update' + this.computeHash([]), () => this.getShowMoreLabelForAngular__update())
        )).then(__v => this.getShowMoreLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShowMoreLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getShowMoreLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async showMoreLeftClick(event_$: void) {
        if (await this.showMoreRuns(this.getShown()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.showMoreRuns(this.getShown())));
        }
    }

    public async getGuard4Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return this.canShowMore((await GemListUtil.toArraySync(__regObsToStateVar((await this.getRuns(__regObsToDomainObj, __regObsToStateVar)), "_runs"))), __regObsToStateVar(this.getShown(__regObsToDomainObj, __regObsToStateVar), "_shown"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard4ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard4ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard4ConditionForAngular__CachedResult === undefined) {
            this.getGuard4ConditionForAngular__CachedResult = null;
            this.getGuard4ConditionForAngular__update();
        }
        return this.getGuard4ConditionForAngular__CachedResult;
    }

    public getGuard4ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard4ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard4ConditionForAngular__update' + this.computeHash([]), () => this.getGuard4ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard4ConditionForAngular__update' + this.computeHash([]), () => this.getGuard4ConditionForAngular__update())
        )).then(__v => this.getGuard4ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGuard4ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard4Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMoreRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMoreRowHeightForAngular__CachedResult: string = undefined;
    public getMoreRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMoreRowHeightForAngular__CachedResult === undefined) {
            this.getMoreRowHeightForAngular__CachedResult = null;
            this.getMoreRowHeightForAngular__update();
        }
        return this.getMoreRowHeightForAngular__CachedResult;
    }

    public getMoreRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getMoreRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getMoreRowHeightForAngular__update' + this.computeHash([]), () => this.getMoreRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMoreRowHeightForAngular__update' + this.computeHash([]), () => this.getMoreRowHeightForAngular__update())
        )).then(__v => this.getMoreRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMoreRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMoreRowHeight(__regObsToDomainObj, __regObsToStateVar);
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
            let array = (await GemListUtil.toArraySync(await this.newestFirst((await GemListUtil.toArraySync((await this.getRuns()))))));
            for(let index = 0; index < array.length; index++) {
                let run = array[index];
                {
                }
            }
        }
    }

    async initShown() {
        if (!this._shownSetExternally){
            this.setShown(50);
        }
        await this.initIt2Iterable();
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initShown();
    }

    async initRuns() {
        if (!this._runsSetExternally){
            this.setRunsInternal((await GemListUtil.toArraySync((await FtdtManager.getSimulationRunList()))));
        }
        await this.initSimulationService();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await FtdtManager.addObserver(this);
        await CommandManager.executeCommand<any>(new SimulationRun_subscribeManagerEvents());
        await this.initRuns();
    }

    public async destroy() {
        await FtdtManager.removeObserver(this);
    }

    public async notifySimulationRunDeleted(gemId_$: number) {
        this.notifyRunsObservers();
    }

    public async notifySimulationRunAdded(val_$: SimulationRun) {
        this.notifyRunsObservers();
    }
}
RunListTOP["__class"] = "gui.RunListTOP";
RunListTOP["__interfaces"] = ["ftdt.FtdtObserver"];




