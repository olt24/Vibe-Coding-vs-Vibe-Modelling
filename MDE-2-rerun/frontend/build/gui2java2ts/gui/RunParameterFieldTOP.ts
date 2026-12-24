/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunParameterFieldTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunParameterFieldTOP.nextId++;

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
            let hash: number = RunParameterFieldTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.RunParameterField" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.RunParameterField" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _label: string;

    _labelSetExternally: boolean;

    /*private*/ _kind: string;

    _kindSetExternally: boolean;

    /*private*/ _entry: string;

    _entrySetExternally: boolean;

    public constructor() {
        if (this._label === undefined) { this._label = null; }
        this._labelSetExternally = false;
        if (this._kind === undefined) { this._kind = null; }
        this._kindSetExternally = false;
        if (this._entry === undefined) { this._entry = null; }
        this._entrySetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_label", "gui.RunParameterField" + this.uniqueIdentifier);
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

    public getKind(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._kind;
    }

    private getKindForAngular__CachedResult: string = undefined;
    public getKindForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKindForAngular__CachedResult === undefined) {
            this.getKindForAngular__CachedResult = null;
            this.getKindForAngular__update();
        }
        return this.getKindForAngular__CachedResult;
    }

    public getKindForAngular__update(): void {
        
        Promise.resolve(this.getKindForAngular(
            this.createDomainObserverRegisterFunction('getKindForAngular__update' + this.computeHash([]), () => this.getKindForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKindForAngular__update' + this.computeHash([]), () => this.getKindForAngular__update())
        )).then(__v => this.getKindForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKindForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getKind(__regObsToDomainObj, __regObsToStateVar), "_kind");
    }

    public notifyKindObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_kind", "gui.RunParameterField" + this.uniqueIdentifier);
        this.getKindForAngular__update();
    }

    public setKind(val: string) {
        this._kindSetExternally = true;
        this._kind = val;
        this.notifyKindObservers();
    }

    setKindInternal(val: string) {
        this._kind = val;
    }

    public getEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._entry;
    }

    private getEntryForAngular__CachedResult: string = undefined;
    public getEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEntryForAngular__CachedResult === undefined) {
            this.getEntryForAngular__CachedResult = null;
            this.getEntryForAngular__update();
        }
        return this.getEntryForAngular__CachedResult;
    }

    public getEntryForAngular__update(): void {
        
        Promise.resolve(this.getEntryForAngular(
            this.createDomainObserverRegisterFunction('getEntryForAngular__update' + this.computeHash([]), () => this.getEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEntryForAngular__update' + this.computeHash([]), () => this.getEntryForAngular__update())
        )).then(__v => this.getEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getEntry(__regObsToDomainObj, __regObsToStateVar), "_entry");
    }

    public notifyEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_entry", "gui.RunParameterField" + this.uniqueIdentifier);
        this.getEntryForAngular__update();
    }

    public setEntry(val: string) {
        this._entrySetExternally = true;
        this._entry = val;
        this.notifyEntryObservers();
    }

    setEntryInternal(val: string) {
        this._entry = val;
    }

    public getFieldInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getLabel(__regObsToDomainObj, __regObsToStateVar), "_label");
        return val_$;
    }

    private getFieldInputLabelTextForAngular__CachedResult: string = undefined;
    public getFieldInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFieldInputLabelTextForAngular__CachedResult === undefined) {
            this.getFieldInputLabelTextForAngular__CachedResult = null;
            this.getFieldInputLabelTextForAngular__update();
        }
        return this.getFieldInputLabelTextForAngular__CachedResult;
    }

    public getFieldInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getFieldInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getFieldInputLabelTextForAngular__update' + this.computeHash([]), () => this.getFieldInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFieldInputLabelTextForAngular__update' + this.computeHash([]), () => this.getFieldInputLabelTextForAngular__update())
        )).then(__v => this.getFieldInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFieldInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFieldInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFieldInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getEntry(__regObsToDomainObj, __regObsToStateVar), "_entry");
        return val_$;
    }

    private getFieldInputEntryForAngular__CachedResult: string = undefined;
    public getFieldInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFieldInputEntryForAngular__CachedResult === undefined) {
            this.getFieldInputEntryForAngular__CachedResult = null;
            this.getFieldInputEntryForAngular__update();
        }
        return this.getFieldInputEntryForAngular__CachedResult;
    }

    public getFieldInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getFieldInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getFieldInputEntryForAngular__update' + this.computeHash([]), () => this.getFieldInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFieldInputEntryForAngular__update' + this.computeHash([]), () => this.getFieldInputEntryForAngular__update())
        )).then(__v => this.getFieldInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFieldInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFieldInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFieldInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFieldInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFieldInputEntry(conv_val_$);
        this.setEntry(val_$);
    }

    public isOutsideRange(val_$_$0: string, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getRangeText(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getFieldErrorValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getRangeText(__regObsToStateVar(this.getKind(__regObsToDomainObj, __regObsToStateVar), "_kind"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFieldErrorValueForAngular__CachedResult: string = undefined;
    public getFieldErrorValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFieldErrorValueForAngular__CachedResult === undefined) {
            this.getFieldErrorValueForAngular__CachedResult = null;
            this.getFieldErrorValueForAngular__update();
        }
        return this.getFieldErrorValueForAngular__CachedResult;
    }

    public getFieldErrorValueForAngular__update(): void {
        
        Promise.resolve(this.getFieldErrorValueForAngular(
            this.createDomainObserverRegisterFunction('getFieldErrorValueForAngular__update' + this.computeHash([]), () => this.getFieldErrorValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFieldErrorValueForAngular__update' + this.computeHash([]), () => this.getFieldErrorValueForAngular__update())
        )).then(__v => this.getFieldErrorValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFieldErrorValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFieldErrorValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isOutsideRange(__regObsToStateVar(this.getKind(__regObsToDomainObj, __regObsToStateVar), "_kind"), __regObsToStateVar(this.getEntry(__regObsToDomainObj, __regObsToStateVar), "_entry"), __regObsToDomainObj, __regObsToStateVar);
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

    public getFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getFieldWidthForAngular__CachedResult: string = undefined;
    public getFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFieldWidthForAngular__CachedResult === undefined) {
            this.getFieldWidthForAngular__CachedResult = null;
            this.getFieldWidthForAngular__update();
        }
        return this.getFieldWidthForAngular__CachedResult;
    }

    public getFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getFieldWidthForAngular__update' + this.computeHash([]), () => this.getFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFieldWidthForAngular__update' + this.computeHash([]), () => this.getFieldWidthForAngular__update())
        )).then(__v => this.getFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFieldHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getFieldHeightForAngular__CachedResult: string = undefined;
    public getFieldHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFieldHeightForAngular__CachedResult === undefined) {
            this.getFieldHeightForAngular__CachedResult = null;
            this.getFieldHeightForAngular__update();
        }
        return this.getFieldHeightForAngular__CachedResult;
    }

    public getFieldHeightForAngular__update(): void {
        
        Promise.resolve(this.getFieldHeightForAngular(
            this.createDomainObserverRegisterFunction('getFieldHeightForAngular__update' + this.computeHash([]), () => this.getFieldHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFieldHeightForAngular__update' + this.computeHash([]), () => this.getFieldHeightForAngular__update())
        )).then(__v => this.getFieldHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFieldHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFieldHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initEntry() {
        if (!this._entrySetExternally){
        }
    }

    initKind() {
        if (!this._kindSetExternally){
        }
        this.initEntry();
    }

    initLabel() {
        if (!this._labelSetExternally){
        }
        this.initKind();
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initLabel();
    }

    public destroy() {
    }
}
RunParameterFieldTOP["__class"] = "gui.RunParameterFieldTOP";



