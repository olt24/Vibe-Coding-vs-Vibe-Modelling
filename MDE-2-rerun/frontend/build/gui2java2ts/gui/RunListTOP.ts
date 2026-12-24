/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimulationRun } from 'ftdt/SimulationRun';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunListTOP {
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

    /*private*/ _loads: number;

    _loadsSetExternally: boolean;

    /*private*/ _wantedRuns: number;

    _wantedRunsSetExternally: boolean;

    /*private*/ _olderRuns: boolean;

    _olderRunsSetExternally: boolean;

    public constructor() {
        if (this._loads === undefined) { this._loads = null; }
        this._loadsSetExternally = false;
        if (this._wantedRuns === undefined) { this._wantedRuns = null; }
        this._wantedRunsSetExternally = false;
        if (this._olderRuns === undefined) { this._olderRuns = null; }
        this._olderRunsSetExternally = false;
    }

    public getLoads(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._loads;
    }

    private getLoadsForAngular__CachedResult: number = undefined;
    public getLoadsForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLoadsForAngular__CachedResult === undefined) {
            this.getLoadsForAngular__CachedResult = null;
            this.getLoadsForAngular__update();
        }
        return this.getLoadsForAngular__CachedResult;
    }

    public getLoadsForAngular__update(): void {
        
        Promise.resolve(this.getLoadsForAngular(
            this.createDomainObserverRegisterFunction('getLoadsForAngular__update' + this.computeHash([]), () => this.getLoadsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLoadsForAngular__update' + this.computeHash([]), () => this.getLoadsForAngular__update())
        )).then(__v => this.getLoadsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLoadsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getLoads(__regObsToDomainObj, __regObsToStateVar), "_loads");
    }

    public notifyLoadsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_loads", "gui.RunList" + this.uniqueIdentifier);
        this.getLoadsForAngular__update();
    }

    public setLoads(val: number) {
        this._loadsSetExternally = true;
        this._loads = val;
        this.notifyLoadsObservers();
    }

    setLoadsInternal(val: number) {
        this._loads = val;
    }

    public getWantedRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._wantedRuns;
    }

    private getWantedRunsForAngular__CachedResult: number = undefined;
    public getWantedRunsForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWantedRunsForAngular__CachedResult === undefined) {
            this.getWantedRunsForAngular__CachedResult = null;
            this.getWantedRunsForAngular__update();
        }
        return this.getWantedRunsForAngular__CachedResult;
    }

    public getWantedRunsForAngular__update(): void {
        
        Promise.resolve(this.getWantedRunsForAngular(
            this.createDomainObserverRegisterFunction('getWantedRunsForAngular__update' + this.computeHash([]), () => this.getWantedRunsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWantedRunsForAngular__update' + this.computeHash([]), () => this.getWantedRunsForAngular__update())
        )).then(__v => this.getWantedRunsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWantedRunsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getWantedRuns(__regObsToDomainObj, __regObsToStateVar), "_wantedRuns");
    }

    public notifyWantedRunsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_wantedRuns", "gui.RunList" + this.uniqueIdentifier);
        this.getWantedRunsForAngular__update();
    }

    public setWantedRuns(val: number) {
        this._wantedRunsSetExternally = true;
        this._wantedRuns = val;
        this.notifyWantedRunsObservers();
    }

    setWantedRunsInternal(val: number) {
        this._wantedRuns = val;
    }

    public isOlderRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._olderRuns;
    }

    private isOlderRunsForAngular__CachedResult: boolean = undefined;
    public isOlderRunsForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isOlderRunsForAngular__CachedResult === undefined) {
            this.isOlderRunsForAngular__CachedResult = null;
            this.isOlderRunsForAngular__update();
        }
        return this.isOlderRunsForAngular__CachedResult;
    }

    public isOlderRunsForAngular__update(): void {
        
        Promise.resolve(this.isOlderRunsForAngular(
            this.createDomainObserverRegisterFunction('isOlderRunsForAngular__update' + this.computeHash([]), () => this.isOlderRunsForAngular__update()),
            this.createStateVarObserverRegisterFunction('isOlderRunsForAngular__update' + this.computeHash([]), () => this.isOlderRunsForAngular__update())
        )).then(__v => this.isOlderRunsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isOlderRunsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isOlderRuns(__regObsToDomainObj, __regObsToStateVar), "_olderRuns");
    }

    public notifyOlderRunsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_olderRuns", "gui.RunList" + this.uniqueIdentifier);
        this.isOlderRunsForAngular__update();
    }

    public setOlderRuns(val: boolean) {
        this._olderRunsSetExternally = true;
        this._olderRuns = val;
        this.notifyOlderRunsObservers();
    }

    setOlderRunsInternal(val: boolean) {
        this._olderRuns = val;
    }

    public getTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Runs";
        return val_$;
    }

    private getTitleValueForAngular__CachedResult: string = undefined;
    public getTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTitleValueForAngular__CachedResult === undefined) {
            this.getTitleValueForAngular__CachedResult = null;
            this.getTitleValueForAngular__update();
        }
        return this.getTitleValueForAngular__CachedResult;
    }

    public getTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getTitleValueForAngular__update' + this.computeHash([]), () => this.getTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTitleValueForAngular__update' + this.computeHash([]), () => this.getTitleValueForAngular__update())
        )).then(__v => this.getTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTitleSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getTitleSizeForAngular__CachedResult: string = undefined;
    public getTitleSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTitleSizeForAngular__CachedResult === undefined) {
            this.getTitleSizeForAngular__CachedResult = null;
            this.getTitleSizeForAngular__update();
        }
        return this.getTitleSizeForAngular__CachedResult;
    }

    public getTitleSizeForAngular__update(): void {
        
        Promise.resolve(this.getTitleSizeForAngular(
            this.createDomainObserverRegisterFunction('getTitleSizeForAngular__update' + this.computeHash([]), () => this.getTitleSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTitleSizeForAngular__update' + this.computeHash([]), () => this.getTitleSizeForAngular__update())
        )).then(__v => this.getTitleSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTitleSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTitleSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getCountText(val_$_$0: number, 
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
        const val_$: string = await this.getCountText(__regObsToStateVar(this.getLoads(__regObsToDomainObj, __regObsToStateVar), "_loads"), __regObsToDomainObj, __regObsToStateVar);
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

    public compareRuns(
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
        const val_$: string = "Compare latest runs";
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

    public getCompareButtonWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18rem";
        return val_$;
    }

    private getCompareButtonWidthForAngular__CachedResult: string = undefined;
    public getCompareButtonWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCompareButtonWidthForAngular__CachedResult === undefined) {
            this.getCompareButtonWidthForAngular__CachedResult = null;
            this.getCompareButtonWidthForAngular__update();
        }
        return this.getCompareButtonWidthForAngular__CachedResult;
    }

    public getCompareButtonWidthForAngular__update(): void {
        
        Promise.resolve(this.getCompareButtonWidthForAngular(
            this.createDomainObserverRegisterFunction('getCompareButtonWidthForAngular__update' + this.computeHash([]), () => this.getCompareButtonWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCompareButtonWidthForAngular__update' + this.computeHash([]), () => this.getCompareButtonWidthForAngular__update())
        )).then(__v => this.getCompareButtonWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCompareButtonWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCompareButtonWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public compareButtonLeftClick(event_$: void) {
        if (this.compareRuns() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.compareRuns());
        }
    }

    public getHeadNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Run";
        return val_$;
    }

    private getHeadNameValueForAngular__CachedResult: string = undefined;
    public getHeadNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadNameValueForAngular__CachedResult === undefined) {
            this.getHeadNameValueForAngular__CachedResult = null;
            this.getHeadNameValueForAngular__update();
        }
        return this.getHeadNameValueForAngular__CachedResult;
    }

    public getHeadNameValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadNameValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadNameValueForAngular__update' + this.computeHash([]), () => this.getHeadNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadNameValueForAngular__update' + this.computeHash([]), () => this.getHeadNameValueForAngular__update())
        )).then(__v => this.getHeadNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadNameWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18rem";
        return val_$;
    }

    private getHeadNameWidthForAngular__CachedResult: string = undefined;
    public getHeadNameWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadNameWidthForAngular__CachedResult === undefined) {
            this.getHeadNameWidthForAngular__CachedResult = null;
            this.getHeadNameWidthForAngular__update();
        }
        return this.getHeadNameWidthForAngular__CachedResult;
    }

    public getHeadNameWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeadNameWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeadNameWidthForAngular__update' + this.computeHash([]), () => this.getHeadNameWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadNameWidthForAngular__update' + this.computeHash([]), () => this.getHeadNameWidthForAngular__update())
        )).then(__v => this.getHeadNameWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadNameWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadNameWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadStartValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start";
        return val_$;
    }

    private getHeadStartValueForAngular__CachedResult: string = undefined;
    public getHeadStartValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadStartValueForAngular__CachedResult === undefined) {
            this.getHeadStartValueForAngular__CachedResult = null;
            this.getHeadStartValueForAngular__update();
        }
        return this.getHeadStartValueForAngular__CachedResult;
    }

    public getHeadStartValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadStartValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadStartValueForAngular__update' + this.computeHash([]), () => this.getHeadStartValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadStartValueForAngular__update' + this.computeHash([]), () => this.getHeadStartValueForAngular__update())
        )).then(__v => this.getHeadStartValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadStartValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadStartValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadStartWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12rem";
        return val_$;
    }

    private getHeadStartWidthForAngular__CachedResult: string = undefined;
    public getHeadStartWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadStartWidthForAngular__CachedResult === undefined) {
            this.getHeadStartWidthForAngular__CachedResult = null;
            this.getHeadStartWidthForAngular__update();
        }
        return this.getHeadStartWidthForAngular__CachedResult;
    }

    public getHeadStartWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeadStartWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeadStartWidthForAngular__update' + this.computeHash([]), () => this.getHeadStartWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadStartWidthForAngular__update' + this.computeHash([]), () => this.getHeadStartWidthForAngular__update())
        )).then(__v => this.getHeadStartWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadStartWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadStartWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadDurationValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Real duration";
        return val_$;
    }

    private getHeadDurationValueForAngular__CachedResult: string = undefined;
    public getHeadDurationValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadDurationValueForAngular__CachedResult === undefined) {
            this.getHeadDurationValueForAngular__CachedResult = null;
            this.getHeadDurationValueForAngular__update();
        }
        return this.getHeadDurationValueForAngular__CachedResult;
    }

    public getHeadDurationValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadDurationValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadDurationValueForAngular__update' + this.computeHash([]), () => this.getHeadDurationValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadDurationValueForAngular__update' + this.computeHash([]), () => this.getHeadDurationValueForAngular__update())
        )).then(__v => this.getHeadDurationValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadDurationValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadDurationValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadDurationWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getHeadDurationWidthForAngular__CachedResult: string = undefined;
    public getHeadDurationWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadDurationWidthForAngular__CachedResult === undefined) {
            this.getHeadDurationWidthForAngular__CachedResult = null;
            this.getHeadDurationWidthForAngular__update();
        }
        return this.getHeadDurationWidthForAngular__CachedResult;
    }

    public getHeadDurationWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeadDurationWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeadDurationWidthForAngular__update' + this.computeHash([]), () => this.getHeadDurationWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadDurationWidthForAngular__update' + this.computeHash([]), () => this.getHeadDurationWidthForAngular__update())
        )).then(__v => this.getHeadDurationWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadDurationWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadDurationWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadSummaryValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Parameters";
        return val_$;
    }

    private getHeadSummaryValueForAngular__CachedResult: string = undefined;
    public getHeadSummaryValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadSummaryValueForAngular__CachedResult === undefined) {
            this.getHeadSummaryValueForAngular__CachedResult = null;
            this.getHeadSummaryValueForAngular__update();
        }
        return this.getHeadSummaryValueForAngular__CachedResult;
    }

    public getHeadSummaryValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadSummaryValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadSummaryValueForAngular__update' + this.computeHash([]), () => this.getHeadSummaryValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadSummaryValueForAngular__update' + this.computeHash([]), () => this.getHeadSummaryValueForAngular__update())
        )).then(__v => this.getHeadSummaryValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadSummaryValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadSummaryValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadSummaryWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "22rem";
        return val_$;
    }

    private getHeadSummaryWidthForAngular__CachedResult: string = undefined;
    public getHeadSummaryWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadSummaryWidthForAngular__CachedResult === undefined) {
            this.getHeadSummaryWidthForAngular__CachedResult = null;
            this.getHeadSummaryWidthForAngular__update();
        }
        return this.getHeadSummaryWidthForAngular__CachedResult;
    }

    public getHeadSummaryWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeadSummaryWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeadSummaryWidthForAngular__update' + this.computeHash([]), () => this.getHeadSummaryWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadSummaryWidthForAngular__update' + this.computeHash([]), () => this.getHeadSummaryWidthForAngular__update())
        )).then(__v => this.getHeadSummaryWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadSummaryWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadSummaryWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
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

    public getShownRuns(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimulationRun> {
        return null;
    }

    public getRunName(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public openRun(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getOpenButtonLabel(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = this.getRunName(shown, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getOpenButtonLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getOpenButtonLabelForAngular__ChangeDetection(shown: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenButtonLabelForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getOpenButtonLabelForAngular__CachedResult.set([shown.getGemId()], null);
            this.getOpenButtonLabelForAngular__update(shown);
        }
        return this.getOpenButtonLabelForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getOpenButtonLabelForAngular__update(shown: SimulationRun): void {
        
        Promise.resolve(this.getOpenButtonLabelForAngular(shown,
            this.createDomainObserverRegisterFunction('getOpenButtonLabelForAngular__update' + this.computeHash([shown]), () => this.getOpenButtonLabelForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getOpenButtonLabelForAngular__update' + this.computeHash([shown]), () => this.getOpenButtonLabelForAngular__update(shown))
        )).then(__v => this.getOpenButtonLabelForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getOpenButtonLabelForAngular(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getOpenButtonLabel(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getOpenButtonWidth(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = "18rem";
        return val_$;
    }

    private getOpenButtonWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getOpenButtonWidthForAngular__ChangeDetection(shown: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenButtonWidthForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getOpenButtonWidthForAngular__CachedResult.set([shown.getGemId()], null);
            this.getOpenButtonWidthForAngular__update(shown);
        }
        return this.getOpenButtonWidthForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getOpenButtonWidthForAngular__update(shown: SimulationRun): void {
        
        Promise.resolve(this.getOpenButtonWidthForAngular(shown,
            this.createDomainObserverRegisterFunction('getOpenButtonWidthForAngular__update' + this.computeHash([shown]), () => this.getOpenButtonWidthForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getOpenButtonWidthForAngular__update' + this.computeHash([shown]), () => this.getOpenButtonWidthForAngular__update(shown))
        )).then(__v => this.getOpenButtonWidthForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getOpenButtonWidthForAngular(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getOpenButtonWidth(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public openButtonLeftClick(event_$: void, shown: SimulationRun) {
        if (this.openRun(shown) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openRun(shown));
        }
    }

    public getStartText(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowStartValue(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = this.getStartText(shown, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowStartValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowStartValueForAngular__ChangeDetection(shown: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowStartValueForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowStartValueForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowStartValueForAngular__update(shown);
        }
        return this.getRowStartValueForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowStartValueForAngular__update(shown: SimulationRun): void {
        
        Promise.resolve(this.getRowStartValueForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowStartValueForAngular__update' + this.computeHash([shown]), () => this.getRowStartValueForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowStartValueForAngular__update' + this.computeHash([shown]), () => this.getRowStartValueForAngular__update(shown))
        )).then(__v => this.getRowStartValueForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowStartValueForAngular(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowStartValue(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowStartWidth(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = "12rem";
        return val_$;
    }

    private getRowStartWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowStartWidthForAngular__ChangeDetection(shown: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowStartWidthForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowStartWidthForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowStartWidthForAngular__update(shown);
        }
        return this.getRowStartWidthForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowStartWidthForAngular__update(shown: SimulationRun): void {
        
        Promise.resolve(this.getRowStartWidthForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowStartWidthForAngular__update' + this.computeHash([shown]), () => this.getRowStartWidthForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowStartWidthForAngular__update' + this.computeHash([shown]), () => this.getRowStartWidthForAngular__update(shown))
        )).then(__v => this.getRowStartWidthForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowStartWidthForAngular(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowStartWidth(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationText(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowDurationValue(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = this.getDurationText(shown, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowDurationValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowDurationValueForAngular__ChangeDetection(shown: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowDurationValueForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowDurationValueForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowDurationValueForAngular__update(shown);
        }
        return this.getRowDurationValueForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowDurationValueForAngular__update(shown: SimulationRun): void {
        
        Promise.resolve(this.getRowDurationValueForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowDurationValueForAngular__update' + this.computeHash([shown]), () => this.getRowDurationValueForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowDurationValueForAngular__update' + this.computeHash([shown]), () => this.getRowDurationValueForAngular__update(shown))
        )).then(__v => this.getRowDurationValueForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowDurationValueForAngular(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowDurationValue(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowDurationWidth(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getRowDurationWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowDurationWidthForAngular__ChangeDetection(shown: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowDurationWidthForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowDurationWidthForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowDurationWidthForAngular__update(shown);
        }
        return this.getRowDurationWidthForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowDurationWidthForAngular__update(shown: SimulationRun): void {
        
        Promise.resolve(this.getRowDurationWidthForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowDurationWidthForAngular__update' + this.computeHash([shown]), () => this.getRowDurationWidthForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowDurationWidthForAngular__update' + this.computeHash([shown]), () => this.getRowDurationWidthForAngular__update(shown))
        )).then(__v => this.getRowDurationWidthForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowDurationWidthForAngular(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowDurationWidth(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getSummaryText(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getRowSummaryValue(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = await this.getSummaryText(shown, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowSummaryValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowSummaryValueForAngular__ChangeDetection(shown: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowSummaryValueForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowSummaryValueForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowSummaryValueForAngular__update(shown);
        }
        return this.getRowSummaryValueForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowSummaryValueForAngular__update(shown: SimulationRun): void {
        
        Promise.resolve(this.getRowSummaryValueForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowSummaryValueForAngular__update' + this.computeHash([shown]), () => this.getRowSummaryValueForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowSummaryValueForAngular__update' + this.computeHash([shown]), () => this.getRowSummaryValueForAngular__update(shown))
        )).then(__v => this.getRowSummaryValueForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getRowSummaryValueForAngular(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(shown);
        return await this.getRowSummaryValue(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowSummaryWidth(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = "22rem";
        return val_$;
    }

    private getRowSummaryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowSummaryWidthForAngular__ChangeDetection(shown: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowSummaryWidthForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowSummaryWidthForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowSummaryWidthForAngular__update(shown);
        }
        return this.getRowSummaryWidthForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowSummaryWidthForAngular__update(shown: SimulationRun): void {
        
        Promise.resolve(this.getRowSummaryWidthForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowSummaryWidthForAngular__update' + this.computeHash([shown]), () => this.getRowSummaryWidthForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowSummaryWidthForAngular__update' + this.computeHash([shown]), () => this.getRowSummaryWidthForAngular__update(shown))
        )).then(__v => this.getRowSummaryWidthForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowSummaryWidthForAngular(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowSummaryWidth(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRunRowHeight(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRunRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunRowHeightForAngular__ChangeDetection(shown: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunRowHeightForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRunRowHeightForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRunRowHeightForAngular__update(shown);
        }
        return this.getRunRowHeightForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRunRowHeightForAngular__update(shown: SimulationRun): void {
        
        Promise.resolve(this.getRunRowHeightForAngular(shown,
            this.createDomainObserverRegisterFunction('getRunRowHeightForAngular__update' + this.computeHash([shown]), () => this.getRunRowHeightForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRunRowHeightForAngular__update' + this.computeHash([shown]), () => this.getRunRowHeightForAngular__update(shown))
        )).then(__v => this.getRunRowHeightForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunRowHeightForAngular(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRunRowHeight(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRunRowVAlign(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getRunRowVAlignForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunRowVAlignForAngular__ChangeDetection(shown: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunRowVAlignForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRunRowVAlignForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRunRowVAlignForAngular__update(shown);
        }
        return this.getRunRowVAlignForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRunRowVAlignForAngular__update(shown: SimulationRun): void {
        
        Promise.resolve(this.getRunRowVAlignForAngular(shown,
            this.createDomainObserverRegisterFunction('getRunRowVAlignForAngular__update' + this.computeHash([shown]), () => this.getRunRowVAlignForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRunRowVAlignForAngular__update' + this.computeHash([shown]), () => this.getRunRowVAlignForAngular__update(shown))
        )).then(__v => this.getRunRowVAlignForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunRowVAlignForAngular(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRunRowVAlign(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getShownRuns(__regObsToStateVar(this.getLoads(__regObsToDomainObj, __regObsToStateVar), "_loads"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt1IterableForAngular__CachedResult: Array<SimulationRun> = undefined;
    public getIt1IterableForAngular__ChangeDetection(): Array<SimulationRun> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getRunListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRunListHeightForAngular__CachedResult: string = undefined;
    public getRunListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunListHeightForAngular__CachedResult === undefined) {
            this.getRunListHeightForAngular__CachedResult = null;
            this.getRunListHeightForAngular__update();
        }
        return this.getRunListHeightForAngular__CachedResult;
    }

    public getRunListHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunListHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunListHeightForAngular__update' + this.computeHash([]), () => this.getRunListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunListHeightForAngular__update' + this.computeHash([]), () => this.getRunListHeightForAngular__update())
        )).then(__v => this.getRunListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getRunListRowGapForAngular__CachedResult: string = undefined;
    public getRunListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunListRowGapForAngular__CachedResult === undefined) {
            this.getRunListRowGapForAngular__CachedResult = null;
            this.getRunListRowGapForAngular__update();
        }
        return this.getRunListRowGapForAngular__CachedResult;
    }

    public getRunListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRunListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRunListRowGapForAngular__update' + this.computeHash([]), () => this.getRunListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunListRowGapForAngular__update' + this.computeHash([]), () => this.getRunListRowGapForAngular__update())
        )).then(__v => this.getRunListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public async showMore(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getMoreButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Show more";
        return val_$;
    }

    private getMoreButtonLabelForAngular__CachedResult: string = undefined;
    public getMoreButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMoreButtonLabelForAngular__CachedResult === undefined) {
            this.getMoreButtonLabelForAngular__CachedResult = null;
            this.getMoreButtonLabelForAngular__update();
        }
        return this.getMoreButtonLabelForAngular__CachedResult;
    }

    public getMoreButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getMoreButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getMoreButtonLabelForAngular__update' + this.computeHash([]), () => this.getMoreButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMoreButtonLabelForAngular__update' + this.computeHash([]), () => this.getMoreButtonLabelForAngular__update())
        )).then(__v => this.getMoreButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMoreButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMoreButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async moreButtonLeftClick(event_$: void) {
        if (await this.showMore() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.showMore()));
        }
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.isOlderRuns(__regObsToDomainObj, __regObsToStateVar), "_olderRuns");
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

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getShownRuns(this.getLoads())));
            for(let index = 0; index < array.length; index++) {
                let shown = array[index];
                {
                }
            }
        }
    }

    async initOlderRuns() {
        if (!this._olderRunsSetExternally){
            this.setOlderRuns(false);
        }
        await this.initIt1Iterable();
    }

    async initWantedRuns() {
        if (!this._wantedRunsSetExternally){
            this.setWantedRuns(50);
        }
        await this.initOlderRuns();
    }

    async initLoads() {
        if (!this._loadsSetExternally){
            this.setLoads(0);
        }
        await this.initWantedRuns();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initLoads();
    }

    public destroy() {
    }
}
RunListTOP["__class"] = "gui.RunListTOP";



