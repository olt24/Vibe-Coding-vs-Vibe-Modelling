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
export abstract class RunProgressBlockTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunProgressBlockTOP.nextId++;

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
            let hash: number = RunProgressBlockTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.RunProgressBlock" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.RunProgressBlock" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    /*private*/ _barHeight: string;

    _barHeightSetExternally: boolean;

    /*private*/ _barWidth: string;

    _barWidthSetExternally: boolean;

    public constructor() {
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._barHeight === undefined) { this._barHeight = null; }
        this._barHeightSetExternally = false;
        if (this._barWidth === undefined) { this._barWidth = null; }
        this._barWidthSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulationService", "gui.RunProgressBlock" + this.uniqueIdentifier);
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

    public getBarHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._barHeight;
    }

    private getBarHeightForAngular__CachedResult: string = undefined;
    public getBarHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBarHeightForAngular__CachedResult === undefined) {
            this.getBarHeightForAngular__CachedResult = null;
            this.getBarHeightForAngular__update();
        }
        return this.getBarHeightForAngular__CachedResult;
    }

    public getBarHeightForAngular__update(): void {
        
        Promise.resolve(this.getBarHeightForAngular(
            this.createDomainObserverRegisterFunction('getBarHeightForAngular__update' + this.computeHash([]), () => this.getBarHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBarHeightForAngular__update' + this.computeHash([]), () => this.getBarHeightForAngular__update())
        )).then(__v => this.getBarHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBarHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getBarHeight(__regObsToDomainObj, __regObsToStateVar), "_barHeight");
    }

    public notifyBarHeightObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_barHeight", "gui.RunProgressBlock" + this.uniqueIdentifier);
        this.getBarHeightForAngular__update();
    }

    public setBarHeight(val: string) {
        this._barHeightSetExternally = true;
        this._barHeight = val;
        this.notifyBarHeightObservers();
    }

    setBarHeightInternal(val: string) {
        this._barHeight = val;
    }

    public getBarWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._barWidth;
    }

    private getBarWidthForAngular__CachedResult: string = undefined;
    public getBarWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBarWidthForAngular__CachedResult === undefined) {
            this.getBarWidthForAngular__CachedResult = null;
            this.getBarWidthForAngular__update();
        }
        return this.getBarWidthForAngular__CachedResult;
    }

    public getBarWidthForAngular__update(): void {
        
        Promise.resolve(this.getBarWidthForAngular(
            this.createDomainObserverRegisterFunction('getBarWidthForAngular__update' + this.computeHash([]), () => this.getBarWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBarWidthForAngular__update' + this.computeHash([]), () => this.getBarWidthForAngular__update())
        )).then(__v => this.getBarWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBarWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getBarWidth(__regObsToDomainObj, __regObsToStateVar), "_barWidth");
    }

    public notifyBarWidthObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_barWidth", "gui.RunProgressBlock" + this.uniqueIdentifier);
        this.getBarWidthForAngular__update();
    }

    public setBarWidth(val: string) {
        this._barWidthSetExternally = true;
        this._barWidth = val;
        this.notifyBarWidthObservers();
    }

    setBarWidthInternal(val: string) {
        this._barWidth = val;
    }

    public timeInfo(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getProgressTimeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.timeInfo(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getProgressTimeValueForAngular__CachedResult: string = undefined;
    public getProgressTimeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProgressTimeValueForAngular__CachedResult === undefined) {
            this.getProgressTimeValueForAngular__CachedResult = null;
            this.getProgressTimeValueForAngular__update();
        }
        return this.getProgressTimeValueForAngular__CachedResult;
    }

    public getProgressTimeValueForAngular__update(): void {
        
        Promise.resolve(this.getProgressTimeValueForAngular(
            this.createDomainObserverRegisterFunction('getProgressTimeValueForAngular__update' + this.computeHash([]), () => this.getProgressTimeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProgressTimeValueForAngular__update' + this.computeHash([]), () => this.getProgressTimeValueForAngular__update())
        )).then(__v => this.getProgressTimeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProgressTimeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProgressTimeValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public fillWidth(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getProgressFillWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.fillWidth(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getProgressFillWidthForAngular__CachedResult: string = undefined;
    public getProgressFillWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProgressFillWidthForAngular__CachedResult === undefined) {
            this.getProgressFillWidthForAngular__CachedResult = null;
            this.getProgressFillWidthForAngular__update();
        }
        return this.getProgressFillWidthForAngular__CachedResult;
    }

    public getProgressFillWidthForAngular__update(): void {
        
        Promise.resolve(this.getProgressFillWidthForAngular(
            this.createDomainObserverRegisterFunction('getProgressFillWidthForAngular__update' + this.computeHash([]), () => this.getProgressFillWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProgressFillWidthForAngular__update' + this.computeHash([]), () => this.getProgressFillWidthForAngular__update())
        )).then(__v => this.getProgressFillWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProgressFillWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProgressFillWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProgressFillHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getBarHeight(__regObsToDomainObj, __regObsToStateVar), "_barHeight");
        return val_$;
    }

    private getProgressFillHeightForAngular__CachedResult: string = undefined;
    public getProgressFillHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProgressFillHeightForAngular__CachedResult === undefined) {
            this.getProgressFillHeightForAngular__CachedResult = null;
            this.getProgressFillHeightForAngular__update();
        }
        return this.getProgressFillHeightForAngular__CachedResult;
    }

    public getProgressFillHeightForAngular__update(): void {
        
        Promise.resolve(this.getProgressFillHeightForAngular(
            this.createDomainObserverRegisterFunction('getProgressFillHeightForAngular__update' + this.computeHash([]), () => this.getProgressFillHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProgressFillHeightForAngular__update' + this.computeHash([]), () => this.getProgressFillHeightForAngular__update())
        )).then(__v => this.getProgressFillHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProgressFillHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProgressFillHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProgressTrackWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getBarWidth(__regObsToDomainObj, __regObsToStateVar), "_barWidth");
        return val_$;
    }

    private getProgressTrackWidthForAngular__CachedResult: string = undefined;
    public getProgressTrackWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProgressTrackWidthForAngular__CachedResult === undefined) {
            this.getProgressTrackWidthForAngular__CachedResult = null;
            this.getProgressTrackWidthForAngular__update();
        }
        return this.getProgressTrackWidthForAngular__CachedResult;
    }

    public getProgressTrackWidthForAngular__update(): void {
        
        Promise.resolve(this.getProgressTrackWidthForAngular(
            this.createDomainObserverRegisterFunction('getProgressTrackWidthForAngular__update' + this.computeHash([]), () => this.getProgressTrackWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProgressTrackWidthForAngular__update' + this.computeHash([]), () => this.getProgressTrackWidthForAngular__update())
        )).then(__v => this.getProgressTrackWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProgressTrackWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProgressTrackWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProgressTrackHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getBarHeight(__regObsToDomainObj, __regObsToStateVar), "_barHeight");
        return val_$;
    }

    private getProgressTrackHeightForAngular__CachedResult: string = undefined;
    public getProgressTrackHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProgressTrackHeightForAngular__CachedResult === undefined) {
            this.getProgressTrackHeightForAngular__CachedResult = null;
            this.getProgressTrackHeightForAngular__update();
        }
        return this.getProgressTrackHeightForAngular__CachedResult;
    }

    public getProgressTrackHeightForAngular__update(): void {
        
        Promise.resolve(this.getProgressTrackHeightForAngular(
            this.createDomainObserverRegisterFunction('getProgressTrackHeightForAngular__update' + this.computeHash([]), () => this.getProgressTrackHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProgressTrackHeightForAngular__update' + this.computeHash([]), () => this.getProgressTrackHeightForAngular__update())
        )).then(__v => this.getProgressTrackHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProgressTrackHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProgressTrackHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public packagesInfo(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getProgressPackagesValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.packagesInfo(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getProgressPackagesValueForAngular__CachedResult: string = undefined;
    public getProgressPackagesValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProgressPackagesValueForAngular__CachedResult === undefined) {
            this.getProgressPackagesValueForAngular__CachedResult = null;
            this.getProgressPackagesValueForAngular__update();
        }
        return this.getProgressPackagesValueForAngular__CachedResult;
    }

    public getProgressPackagesValueForAngular__update(): void {
        
        Promise.resolve(this.getProgressPackagesValueForAngular(
            this.createDomainObserverRegisterFunction('getProgressPackagesValueForAngular__update' + this.computeHash([]), () => this.getProgressPackagesValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProgressPackagesValueForAngular__update' + this.computeHash([]), () => this.getProgressPackagesValueForAngular__update())
        )).then(__v => this.getProgressPackagesValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProgressPackagesValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProgressPackagesValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProgressBlockHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getProgressBlockHeightForAngular__CachedResult: string = undefined;
    public getProgressBlockHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProgressBlockHeightForAngular__CachedResult === undefined) {
            this.getProgressBlockHeightForAngular__CachedResult = null;
            this.getProgressBlockHeightForAngular__update();
        }
        return this.getProgressBlockHeightForAngular__CachedResult;
    }

    public getProgressBlockHeightForAngular__update(): void {
        
        Promise.resolve(this.getProgressBlockHeightForAngular(
            this.createDomainObserverRegisterFunction('getProgressBlockHeightForAngular__update' + this.computeHash([]), () => this.getProgressBlockHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProgressBlockHeightForAngular__update' + this.computeHash([]), () => this.getProgressBlockHeightForAngular__update())
        )).then(__v => this.getProgressBlockHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProgressBlockHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProgressBlockHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initBarWidth() {
        if (!this._barWidthSetExternally){
        }
    }

    initBarHeight() {
        if (!this._barHeightSetExternally){
        }
        this.initBarWidth();
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        this.initBarHeight();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSimulationService();
    }

    public destroy() {
    }
}
RunProgressBlockTOP["__class"] = "gui.RunProgressBlockTOP";



