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

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    /*private*/ _shownRuns: Array<SimulationRun>;

    _shownRunsSetExternally: boolean;

    public constructor() {
        super();
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._shownRuns === undefined) { this._shownRuns = null; }
        this._shownRunsSetExternally = false;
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

    public getShownRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimulationRun> {
        return this._shownRuns;
    }

    private getShownRunsForAngular__CachedResult: Array<SimulationRun> = undefined;
    public getShownRunsForAngular__ChangeDetection(): Array<SimulationRun> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShownRunsForAngular__CachedResult === undefined) {
            this.getShownRunsForAngular__CachedResult = null;
            this.getShownRunsForAngular__update();
        }
        return this.getShownRunsForAngular__CachedResult;
    }

    public getShownRunsForAngular__update(): void {
        
        Promise.resolve(this.getShownRunsForAngular(
            this.createDomainObserverRegisterFunction('getShownRunsForAngular__update' + this.computeHash([]), () => this.getShownRunsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShownRunsForAngular__update' + this.computeHash([]), () => this.getShownRunsForAngular__update())
        )).then(__v => this.getShownRunsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getShownRunsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getShownRuns(__regObsToDomainObj, __regObsToStateVar)), "_shownRuns"))));
    }

    public notifyShownRunsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_shownRuns", "gui.RunList" + this.uniqueIdentifier);
        this.getShownRunsForAngular__update();
    }

    public setShownRuns(val: Array<SimulationRun>) {
        this._shownRunsSetExternally = true;
        this._shownRuns = val;
        this.notifyShownRunsObservers();
    }

    setShownRunsInternal(val: Array<SimulationRun>) {
        this._shownRuns = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getTitleTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Runs";
        return val_$;
    }

    private getTitleTextValueForAngular__CachedResult: string = undefined;
    public getTitleTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTitleTextValueForAngular__CachedResult === undefined) {
            this.getTitleTextValueForAngular__CachedResult = null;
            this.getTitleTextValueForAngular__update();
        }
        return this.getTitleTextValueForAngular__CachedResult;
    }

    public getTitleTextValueForAngular__update(): void {
        
        Promise.resolve(this.getTitleTextValueForAngular(
            this.createDomainObserverRegisterFunction('getTitleTextValueForAngular__update' + this.computeHash([]), () => this.getTitleTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTitleTextValueForAngular__update' + this.computeHash([]), () => this.getTitleTextValueForAngular__update())
        )).then(__v => this.getTitleTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTitleTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTitleTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getCountText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getCountTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getCountText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCountTextValueForAngular__CachedResult: string = undefined;
    public getCountTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCountTextValueForAngular__CachedResult === undefined) {
            this.getCountTextValueForAngular__CachedResult = null;
            this.getCountTextValueForAngular__update();
        }
        return this.getCountTextValueForAngular__CachedResult;
    }

    public getCountTextValueForAngular__update(): void {
        
        Promise.resolve(this.getCountTextValueForAngular(
            this.createDomainObserverRegisterFunction('getCountTextValueForAngular__update' + this.computeHash([]), () => this.getCountTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCountTextValueForAngular__update' + this.computeHash([]), () => this.getCountTextValueForAngular__update())
        )).then(__v => this.getCountTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getCountTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCountTextValue(__regObsToDomainObj, __regObsToStateVar);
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

    public async hasRows(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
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

    public getHeaderRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHeaderRowHeightForAngular__CachedResult: string = undefined;
    public getHeaderRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderRowHeightForAngular__CachedResult === undefined) {
            this.getHeaderRowHeightForAngular__CachedResult = null;
            this.getHeaderRowHeightForAngular__update();
        }
        return this.getHeaderRowHeightForAngular__CachedResult;
    }

    public getHeaderRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getHeaderRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getHeaderRowHeightForAngular__update' + this.computeHash([]), () => this.getHeaderRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderRowHeightForAngular__update' + this.computeHash([]), () => this.getHeaderRowHeightForAngular__update())
        )).then(__v => this.getHeaderRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getRows(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return null;
    }

    public openRun(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getNameOf(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getGemText3Value(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        if (false){
            return null;
        }
        const val_$: string = this.getNameOf(r, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText3ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText3ValueForAngular__ChangeDetection(r: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText3ValueForAngular__CachedResult.get([r.getGemId()]) === undefined) {
            this.getGemText3ValueForAngular__CachedResult.set([r.getGemId()], null);
            this.getGemText3ValueForAngular__update(r);
        }
        return this.getGemText3ValueForAngular__CachedResult.get([r.getGemId()]);
    }

    public getGemText3ValueForAngular__update(r: SimulationRun): void {
        
        Promise.resolve(this.getGemText3ValueForAngular(r,
            this.createDomainObserverRegisterFunction('getGemText3ValueForAngular__update' + this.computeHash([r]), () => this.getGemText3ValueForAngular__update(r)),
            this.createStateVarObserverRegisterFunction('getGemText3ValueForAngular__update' + this.computeHash([r]), () => this.getGemText3ValueForAngular__update(r))
        )).then(__v => this.getGemText3ValueForAngular__CachedResult.set([r.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGemText3ValueForAngular(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        return this.getGemText3Value(r, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStartOf(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getGemText4Value(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        if (false){
            return null;
        }
        const val_$: string = this.getStartOf(r, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText4ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText4ValueForAngular__ChangeDetection(r: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText4ValueForAngular__CachedResult.get([r.getGemId()]) === undefined) {
            this.getGemText4ValueForAngular__CachedResult.set([r.getGemId()], null);
            this.getGemText4ValueForAngular__update(r);
        }
        return this.getGemText4ValueForAngular__CachedResult.get([r.getGemId()]);
    }

    public getGemText4ValueForAngular__update(r: SimulationRun): void {
        
        Promise.resolve(this.getGemText4ValueForAngular(r,
            this.createDomainObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([r]), () => this.getGemText4ValueForAngular__update(r)),
            this.createStateVarObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([r]), () => this.getGemText4ValueForAngular__update(r))
        )).then(__v => this.getGemText4ValueForAngular__CachedResult.set([r.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGemText4ValueForAngular(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        return this.getGemText4Value(r, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationOf(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getGemText5Value(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        if (false){
            return null;
        }
        const val_$: string = this.getDurationOf(r, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText5ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText5ValueForAngular__ChangeDetection(r: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText5ValueForAngular__CachedResult.get([r.getGemId()]) === undefined) {
            this.getGemText5ValueForAngular__CachedResult.set([r.getGemId()], null);
            this.getGemText5ValueForAngular__update(r);
        }
        return this.getGemText5ValueForAngular__CachedResult.get([r.getGemId()]);
    }

    public getGemText5ValueForAngular__update(r: SimulationRun): void {
        
        Promise.resolve(this.getGemText5ValueForAngular(r,
            this.createDomainObserverRegisterFunction('getGemText5ValueForAngular__update' + this.computeHash([r]), () => this.getGemText5ValueForAngular__update(r)),
            this.createStateVarObserverRegisterFunction('getGemText5ValueForAngular__update' + this.computeHash([r]), () => this.getGemText5ValueForAngular__update(r))
        )).then(__v => this.getGemText5ValueForAngular__CachedResult.set([r.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGemText5ValueForAngular(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        return this.getGemText5Value(r, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSummaryOf(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getGemText6Value(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        if (false){
            return null;
        }
        const val_$: string = this.getSummaryOf(r, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText6ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText6ValueForAngular__ChangeDetection(r: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText6ValueForAngular__CachedResult.get([r.getGemId()]) === undefined) {
            this.getGemText6ValueForAngular__CachedResult.set([r.getGemId()], null);
            this.getGemText6ValueForAngular__update(r);
        }
        return this.getGemText6ValueForAngular__CachedResult.get([r.getGemId()]);
    }

    public getGemText6ValueForAngular__update(r: SimulationRun): void {
        
        Promise.resolve(this.getGemText6ValueForAngular(r,
            this.createDomainObserverRegisterFunction('getGemText6ValueForAngular__update' + this.computeHash([r]), () => this.getGemText6ValueForAngular__update(r)),
            this.createStateVarObserverRegisterFunction('getGemText6ValueForAngular__update' + this.computeHash([r]), () => this.getGemText6ValueForAngular__update(r))
        )).then(__v => this.getGemText6ValueForAngular__CachedResult.set([r.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGemText6ValueForAngular(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        return this.getGemText6Value(r, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRunRowHeight(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunRowHeightForAngular__ChangeDetection(r: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunRowHeightForAngular__CachedResult.get([r.getGemId()]) === undefined) {
            this.getRunRowHeightForAngular__CachedResult.set([r.getGemId()], null);
            this.getRunRowHeightForAngular__update(r);
        }
        return this.getRunRowHeightForAngular__CachedResult.get([r.getGemId()]);
    }

    public getRunRowHeightForAngular__update(r: SimulationRun): void {
        
        Promise.resolve(this.getRunRowHeightForAngular(r,
            this.createDomainObserverRegisterFunction('getRunRowHeightForAngular__update' + this.computeHash([r]), () => this.getRunRowHeightForAngular__update(r)),
            this.createStateVarObserverRegisterFunction('getRunRowHeightForAngular__update' + this.computeHash([r]), () => this.getRunRowHeightForAngular__update(r))
        )).then(__v => this.getRunRowHeightForAngular__CachedResult.set([r.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunRowHeightForAngular(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        return this.getRunRowHeight(r, __regObsToDomainObj, __regObsToStateVar);
    }

    public runButtonLeftClick(event_$: void, r: SimulationRun) {
        if (this.openRun(r) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openRun(r));
        }
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getRows(__regObsToDomainObj, __regObsToStateVar)));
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

    public getListAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getListAreaHeightForAngular__CachedResult: string = undefined;
    public getListAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListAreaHeightForAngular__CachedResult === undefined) {
            this.getListAreaHeightForAngular__CachedResult = null;
            this.getListAreaHeightForAngular__update();
        }
        return this.getListAreaHeightForAngular__CachedResult;
    }

    public getListAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getListAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getListAreaHeightForAngular__update' + this.computeHash([]), () => this.getListAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListAreaHeightForAngular__update' + this.computeHash([]), () => this.getListAreaHeightForAngular__update())
        )).then(__v => this.getListAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getListAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEmptyText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getNoRunsTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getEmptyText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getNoRunsTextValueForAngular__CachedResult: string = undefined;
    public getNoRunsTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoRunsTextValueForAngular__CachedResult === undefined) {
            this.getNoRunsTextValueForAngular__CachedResult = null;
            this.getNoRunsTextValueForAngular__update();
        }
        return this.getNoRunsTextValueForAngular__CachedResult;
    }

    public getNoRunsTextValueForAngular__update(): void {
        
        Promise.resolve(this.getNoRunsTextValueForAngular(
            this.createDomainObserverRegisterFunction('getNoRunsTextValueForAngular__update' + this.computeHash([]), () => this.getNoRunsTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoRunsTextValueForAngular__update' + this.computeHash([]), () => this.getNoRunsTextValueForAngular__update())
        )).then(__v => this.getNoRunsTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoRunsTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoRunsTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.hasRows(__regObsToDomainObj, __regObsToStateVar);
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

    public async hasMore(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async showMore(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getShowMoreButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Show more";
        return val_$;
    }

    private getShowMoreButtonLabelForAngular__CachedResult: string = undefined;
    public getShowMoreButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShowMoreButtonLabelForAngular__CachedResult === undefined) {
            this.getShowMoreButtonLabelForAngular__CachedResult = null;
            this.getShowMoreButtonLabelForAngular__update();
        }
        return this.getShowMoreButtonLabelForAngular__CachedResult;
    }

    public getShowMoreButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getShowMoreButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getShowMoreButtonLabelForAngular__update' + this.computeHash([]), () => this.getShowMoreButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShowMoreButtonLabelForAngular__update' + this.computeHash([]), () => this.getShowMoreButtonLabelForAngular__update())
        )).then(__v => this.getShowMoreButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShowMoreButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getShowMoreButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async showMoreButtonLeftClick(event_$: void) {
        if (await this.showMore() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.showMore()));
        }
    }

    public async getGuard7Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.hasMore(__regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard7ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard7ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard7ConditionForAngular__CachedResult === undefined) {
            this.getGuard7ConditionForAngular__CachedResult = null;
            this.getGuard7ConditionForAngular__update();
        }
        return this.getGuard7ConditionForAngular__CachedResult;
    }

    public getGuard7ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard7ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard7ConditionForAngular__update' + this.computeHash([]), () => this.getGuard7ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard7ConditionForAngular__update' + this.computeHash([]), () => this.getGuard7ConditionForAngular__update())
        )).then(__v => this.getGuard7ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGuard7ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard7Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getListColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getListColumnHeightForAngular__CachedResult: string = undefined;
    public getListColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListColumnHeightForAngular__CachedResult === undefined) {
            this.getListColumnHeightForAngular__CachedResult = null;
            this.getListColumnHeightForAngular__update();
        }
        return this.getListColumnHeightForAngular__CachedResult;
    }

    public getListColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getListColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getListColumnHeightForAngular__update' + this.computeHash([]), () => this.getListColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListColumnHeightForAngular__update' + this.computeHash([]), () => this.getListColumnHeightForAngular__update())
        )).then(__v => this.getListColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getListColumnHeight(__regObsToDomainObj, __regObsToStateVar);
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
            let array = (await GemListUtil.toArraySync(await this.getRows()));
            for(let index = 0; index < array.length; index++) {
                let r = array[index];
                {
                }
            }
        }
    }

    async initShownRuns() {
        if (!this._shownRunsSetExternally){
            this.setShownRunsInternal((await GemListUtil.toArraySync((await FtdtManager.getSimulationRunList()))));
        }
        await this.initIt2Iterable();
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initShownRuns();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await FtdtManager.addObserver(this);
        await CommandManager.executeCommand<any>(new SimulationRun_subscribeManagerEvents());
        await this.initSimulationService();
    }

    public async destroy() {
        await FtdtManager.removeObserver(this);
    }

    public async notifySimulationRunDeleted(gemId_$: number) {
        this.notifyShownRunsObservers();
    }

    public async notifySimulationRunAdded(val_$: SimulationRun) {
        this.notifyShownRunsObservers();
    }
}
RunListTOP["__class"] = "gui.RunListTOP";
RunListTOP["__interfaces"] = ["ftdt.FtdtObserver"];




