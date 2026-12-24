/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class PackageMarkerTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = PackageMarkerTOP.nextId++;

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
            let hash: number = PackageMarkerTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.PackageMarker" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.PackageMarker" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _label: string;

    _labelSetExternally: boolean;

    /*private*/ _colourName: string;

    _colourNameSetExternally: boolean;

    public constructor() {
        if (this._label === undefined) { this._label = null; }
        this._labelSetExternally = false;
        if (this._colourName === undefined) { this._colourName = null; }
        this._colourNameSetExternally = false;
    }

    public getLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._label;
    }

    private getLabelForAngular__CachedResult: string = undefined;
    public getLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelForAngular__CachedResult === undefined) {
            this.getLabelForAngular__CachedResult = null;
            this.getLabelForAngular__update();
        }
        return this.getLabelForAngular__CachedResult;
    }

    public getLabelForAngular__update(): void {
        
        Promise.resolve(this.getLabelForAngular(
            this.createDomainObserverRegisterFunction('getLabelForAngular__update' + this.computeHash([]), () => this.getLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelForAngular__update' + this.computeHash([]), () => this.getLabelForAngular__update())
        )).then(__v => this.getLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getLabel(__regObsToDomainObj, __regObsToStateVar), "_label");
    }

    public notifyLabelObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_label", "gui.PackageMarker" + this.uniqueIdentifier);
        this.getLabelForAngular__update();
    }

    public setLabel(val: string) {
        this._labelSetExternally = true;
        this._label = val;
        this.notifyLabelObservers();
    }

    setLabelInternal(val: string) {
        this._label = val;
    }

    public getColourName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._colourName;
    }

    private getColourNameForAngular__CachedResult: string = undefined;
    public getColourNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getColourNameForAngular__CachedResult === undefined) {
            this.getColourNameForAngular__CachedResult = null;
            this.getColourNameForAngular__update();
        }
        return this.getColourNameForAngular__CachedResult;
    }

    public getColourNameForAngular__update(): void {
        
        Promise.resolve(this.getColourNameForAngular(
            this.createDomainObserverRegisterFunction('getColourNameForAngular__update' + this.computeHash([]), () => this.getColourNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getColourNameForAngular__update' + this.computeHash([]), () => this.getColourNameForAngular__update())
        )).then(__v => this.getColourNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getColourNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getColourName(__regObsToDomainObj, __regObsToStateVar), "_colourName");
    }

    public notifyColourNameObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_colourName", "gui.PackageMarker" + this.uniqueIdentifier);
        this.getColourNameForAngular__update();
    }

    public setColourName(val: string) {
        this._colourNameSetExternally = true;
        this._colourName = val;
        this.notifyColourNameObservers();
    }

    setColourNameInternal(val: string) {
        this._colourName = val;
    }

    public isRed(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getRedMarkerValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getLabel(__regObsToDomainObj, __regObsToStateVar), "_label");
        return val_$;
    }

    private getRedMarkerValueForAngular__CachedResult: string = undefined;
    public getRedMarkerValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRedMarkerValueForAngular__CachedResult === undefined) {
            this.getRedMarkerValueForAngular__CachedResult = null;
            this.getRedMarkerValueForAngular__update();
        }
        return this.getRedMarkerValueForAngular__CachedResult;
    }

    public getRedMarkerValueForAngular__update(): void {
        
        Promise.resolve(this.getRedMarkerValueForAngular(
            this.createDomainObserverRegisterFunction('getRedMarkerValueForAngular__update' + this.computeHash([]), () => this.getRedMarkerValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRedMarkerValueForAngular__update' + this.computeHash([]), () => this.getRedMarkerValueForAngular__update())
        )).then(__v => this.getRedMarkerValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRedMarkerValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRedMarkerValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isRed(__regObsToDomainObj, __regObsToStateVar);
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

    public isBlue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getBlueMarkerValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getLabel(__regObsToDomainObj, __regObsToStateVar), "_label");
        return val_$;
    }

    private getBlueMarkerValueForAngular__CachedResult: string = undefined;
    public getBlueMarkerValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBlueMarkerValueForAngular__CachedResult === undefined) {
            this.getBlueMarkerValueForAngular__CachedResult = null;
            this.getBlueMarkerValueForAngular__update();
        }
        return this.getBlueMarkerValueForAngular__CachedResult;
    }

    public getBlueMarkerValueForAngular__update(): void {
        
        Promise.resolve(this.getBlueMarkerValueForAngular(
            this.createDomainObserverRegisterFunction('getBlueMarkerValueForAngular__update' + this.computeHash([]), () => this.getBlueMarkerValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBlueMarkerValueForAngular__update' + this.computeHash([]), () => this.getBlueMarkerValueForAngular__update())
        )).then(__v => this.getBlueMarkerValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBlueMarkerValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBlueMarkerValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isBlue(__regObsToDomainObj, __regObsToStateVar);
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

    public isWhite(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getWhiteMarkerValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getLabel(__regObsToDomainObj, __regObsToStateVar), "_label");
        return val_$;
    }

    private getWhiteMarkerValueForAngular__CachedResult: string = undefined;
    public getWhiteMarkerValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWhiteMarkerValueForAngular__CachedResult === undefined) {
            this.getWhiteMarkerValueForAngular__CachedResult = null;
            this.getWhiteMarkerValueForAngular__update();
        }
        return this.getWhiteMarkerValueForAngular__CachedResult;
    }

    public getWhiteMarkerValueForAngular__update(): void {
        
        Promise.resolve(this.getWhiteMarkerValueForAngular(
            this.createDomainObserverRegisterFunction('getWhiteMarkerValueForAngular__update' + this.computeHash([]), () => this.getWhiteMarkerValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWhiteMarkerValueForAngular__update' + this.computeHash([]), () => this.getWhiteMarkerValueForAngular__update())
        )).then(__v => this.getWhiteMarkerValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWhiteMarkerValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWhiteMarkerValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isWhite(__regObsToDomainObj, __regObsToStateVar);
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

    initColourName() {
        if (!this._colourNameSetExternally){
        }
    }

    initLabel() {
        if (!this._labelSetExternally){
        }
        this.initColourName();
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initLabel();
    }

    public destroy() {
    }
}
PackageMarkerTOP["__class"] = "gui.PackageMarkerTOP";



