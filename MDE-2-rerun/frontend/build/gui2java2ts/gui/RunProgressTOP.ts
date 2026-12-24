/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunProgressTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunProgressTOP.nextId++;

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
            let hash: number = RunProgressTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.RunProgress" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.RunProgress" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    public constructor() {
    }

    public async getTimeText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getTimeTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getTimeText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTimeTextValueForAngular__CachedResult: string = undefined;
    public getTimeTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeTextValueForAngular__CachedResult === undefined) {
            this.getTimeTextValueForAngular__CachedResult = null;
            this.getTimeTextValueForAngular__update();
        }
        return this.getTimeTextValueForAngular__CachedResult;
    }

    public getTimeTextValueForAngular__update(): void {
        
        Promise.resolve(this.getTimeTextValueForAngular(
            this.createDomainObserverRegisterFunction('getTimeTextValueForAngular__update' + this.computeHash([]), () => this.getTimeTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeTextValueForAngular__update' + this.computeHash([]), () => this.getTimeTextValueForAngular__update())
        )).then(__v => this.getTimeTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getTimeTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getTimeTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getFillWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public getFillSpaceValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "";
        return val_$;
    }

    private getFillSpaceValueForAngular__CachedResult: string = undefined;
    public getFillSpaceValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFillSpaceValueForAngular__CachedResult === undefined) {
            this.getFillSpaceValueForAngular__CachedResult = null;
            this.getFillSpaceValueForAngular__update();
        }
        return this.getFillSpaceValueForAngular__CachedResult;
    }

    public getFillSpaceValueForAngular__update(): void {
        
        Promise.resolve(this.getFillSpaceValueForAngular(
            this.createDomainObserverRegisterFunction('getFillSpaceValueForAngular__update' + this.computeHash([]), () => this.getFillSpaceValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFillSpaceValueForAngular__update' + this.computeHash([]), () => this.getFillSpaceValueForAngular__update())
        )).then(__v => this.getFillSpaceValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFillSpaceValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFillSpaceValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getProgressFillWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getFillWidth(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getProgressFillWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getProgressFillWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProgressFillHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.75rem";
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

    public getProgressTrackHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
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

    public getProgressTrackWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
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

    public getProgressTrackHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "flex-start";
        return val_$;
    }

    private getProgressTrackHAlignForAngular__CachedResult: string = undefined;
    public getProgressTrackHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProgressTrackHAlignForAngular__CachedResult === undefined) {
            this.getProgressTrackHAlignForAngular__CachedResult = null;
            this.getProgressTrackHAlignForAngular__update();
        }
        return this.getProgressTrackHAlignForAngular__CachedResult;
    }

    public getProgressTrackHAlignForAngular__update(): void {
        
        Promise.resolve(this.getProgressTrackHAlignForAngular(
            this.createDomainObserverRegisterFunction('getProgressTrackHAlignForAngular__update' + this.computeHash([]), () => this.getProgressTrackHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProgressTrackHAlignForAngular__update' + this.computeHash([]), () => this.getProgressTrackHAlignForAngular__update())
        )).then(__v => this.getProgressTrackHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProgressTrackHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProgressTrackHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getCountsText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getCountsTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getCountsText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCountsTextValueForAngular__CachedResult: string = undefined;
    public getCountsTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCountsTextValueForAngular__CachedResult === undefined) {
            this.getCountsTextValueForAngular__CachedResult = null;
            this.getCountsTextValueForAngular__update();
        }
        return this.getCountsTextValueForAngular__CachedResult;
    }

    public getCountsTextValueForAngular__update(): void {
        
        Promise.resolve(this.getCountsTextValueForAngular(
            this.createDomainObserverRegisterFunction('getCountsTextValueForAngular__update' + this.computeHash([]), () => this.getCountsTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCountsTextValueForAngular__update' + this.computeHash([]), () => this.getCountsTextValueForAngular__update())
        )).then(__v => this.getCountsTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getCountsTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCountsTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProgressBlockHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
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

    public getProgressBlockRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getProgressBlockRowGapForAngular__CachedResult: string = undefined;
    public getProgressBlockRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProgressBlockRowGapForAngular__CachedResult === undefined) {
            this.getProgressBlockRowGapForAngular__CachedResult = null;
            this.getProgressBlockRowGapForAngular__update();
        }
        return this.getProgressBlockRowGapForAngular__CachedResult;
    }

    public getProgressBlockRowGapForAngular__update(): void {
        
        Promise.resolve(this.getProgressBlockRowGapForAngular(
            this.createDomainObserverRegisterFunction('getProgressBlockRowGapForAngular__update' + this.computeHash([]), () => this.getProgressBlockRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProgressBlockRowGapForAngular__update' + this.computeHash([]), () => this.getProgressBlockRowGapForAngular__update())
        )).then(__v => this.getProgressBlockRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProgressBlockRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProgressBlockRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    protected allVarsInited: boolean = false;
    public init() {
    }

    public destroy() {
    }
}
RunProgressTOP["__class"] = "gui.RunProgressTOP";



