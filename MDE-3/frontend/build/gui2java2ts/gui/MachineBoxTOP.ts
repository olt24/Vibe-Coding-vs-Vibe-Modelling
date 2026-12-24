/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MachineState } from 'ftdt/MachineState';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class MachineBoxTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = MachineBoxTOP.nextId++;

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
            let hash: number = MachineBoxTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.MachineBox" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.MachineBox" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _name: string;

    _nameSetExternally: boolean;

    /*private*/ _state: MachineState;

    _stateSetExternally: boolean;

    /*private*/ _packageLabel: string;

    _packageLabelSetExternally: boolean;

    /*private*/ _packageColour: string;

    _packageColourSetExternally: boolean;

    public constructor() {
        if (this._name === undefined) { this._name = null; }
        this._nameSetExternally = false;
        if (this._state === undefined) { this._state = null; }
        this._stateSetExternally = false;
        if (this._packageLabel === undefined) { this._packageLabel = null; }
        this._packageLabelSetExternally = false;
        if (this._packageColour === undefined) { this._packageColour = null; }
        this._packageColourSetExternally = false;
    }

    public getName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._name;
    }

    private getNameForAngular__CachedResult: string = undefined;
    public getNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameForAngular__CachedResult === undefined) {
            this.getNameForAngular__CachedResult = null;
            this.getNameForAngular__update();
        }
        return this.getNameForAngular__CachedResult;
    }

    public getNameForAngular__update(): void {
        
        Promise.resolve(this.getNameForAngular(
            this.createDomainObserverRegisterFunction('getNameForAngular__update' + this.computeHash([]), () => this.getNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameForAngular__update' + this.computeHash([]), () => this.getNameForAngular__update())
        )).then(__v => this.getNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getName(__regObsToDomainObj, __regObsToStateVar), "_name");
    }

    public notifyNameObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_name", "gui.MachineBox" + this.uniqueIdentifier);
        this.getNameForAngular__update();
    }

    public setName(val: string) {
        this._nameSetExternally = true;
        this._name = val;
        this.notifyNameObservers();
    }

    setNameInternal(val: string) {
        this._name = val;
    }

    public getState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._state;
    }

    private getStateForAngular__CachedResult: MachineState = undefined;
    public getStateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateForAngular__CachedResult === undefined) {
            this.getStateForAngular__CachedResult = null;
            this.getStateForAngular__update();
        }
        return this.getStateForAngular__CachedResult;
    }

    public getStateForAngular__update(): void {
        
        Promise.resolve(this.getStateForAngular(
            this.createDomainObserverRegisterFunction('getStateForAngular__update' + this.computeHash([]), () => this.getStateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateForAngular__update' + this.computeHash([]), () => this.getStateForAngular__update())
        )).then(__v => this.getStateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
    }

    public notifyStateObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_state", "gui.MachineBox" + this.uniqueIdentifier);
        this.getStateForAngular__update();
    }

    public setState(val: MachineState) {
        this._stateSetExternally = true;
        this._state = val;
        this.notifyStateObservers();
    }

    setStateInternal(val: MachineState) {
        this._state = val;
    }

    public getPackageLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._packageLabel;
    }

    private getPackageLabelForAngular__CachedResult: string = undefined;
    public getPackageLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageLabelForAngular__CachedResult === undefined) {
            this.getPackageLabelForAngular__CachedResult = null;
            this.getPackageLabelForAngular__update();
        }
        return this.getPackageLabelForAngular__CachedResult;
    }

    public getPackageLabelForAngular__update(): void {
        
        Promise.resolve(this.getPackageLabelForAngular(
            this.createDomainObserverRegisterFunction('getPackageLabelForAngular__update' + this.computeHash([]), () => this.getPackageLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageLabelForAngular__update' + this.computeHash([]), () => this.getPackageLabelForAngular__update())
        )).then(__v => this.getPackageLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getPackageLabel(__regObsToDomainObj, __regObsToStateVar), "_packageLabel");
    }

    public notifyPackageLabelObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_packageLabel", "gui.MachineBox" + this.uniqueIdentifier);
        this.getPackageLabelForAngular__update();
    }

    public setPackageLabel(val: string) {
        this._packageLabelSetExternally = true;
        this._packageLabel = val;
        this.notifyPackageLabelObservers();
    }

    setPackageLabelInternal(val: string) {
        this._packageLabel = val;
    }

    public getPackageColour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._packageColour;
    }

    private getPackageColourForAngular__CachedResult: string = undefined;
    public getPackageColourForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageColourForAngular__CachedResult === undefined) {
            this.getPackageColourForAngular__CachedResult = null;
            this.getPackageColourForAngular__update();
        }
        return this.getPackageColourForAngular__CachedResult;
    }

    public getPackageColourForAngular__update(): void {
        
        Promise.resolve(this.getPackageColourForAngular(
            this.createDomainObserverRegisterFunction('getPackageColourForAngular__update' + this.computeHash([]), () => this.getPackageColourForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageColourForAngular__update' + this.computeHash([]), () => this.getPackageColourForAngular__update())
        )).then(__v => this.getPackageColourForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageColourForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getPackageColour(__regObsToDomainObj, __regObsToStateVar), "_packageColour");
    }

    public notifyPackageColourObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_packageColour", "gui.MachineBox" + this.uniqueIdentifier);
        this.getPackageColourForAngular__update();
    }

    public setPackageColour(val: string) {
        this._packageColourSetExternally = true;
        this._packageColour = val;
        this.notifyPackageColourObservers();
    }

    setPackageColourInternal(val: string) {
        this._packageColour = val;
    }

    public isRunning(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getGemText1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getName(__regObsToDomainObj, __regObsToStateVar), "_name");
        return val_$;
    }

    private getGemText1ValueForAngular__CachedResult: string = undefined;
    public getGemText1ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText1ValueForAngular__CachedResult === undefined) {
            this.getGemText1ValueForAngular__CachedResult = null;
            this.getGemText1ValueForAngular__update();
        }
        return this.getGemText1ValueForAngular__CachedResult;
    }

    public getGemText1ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText1ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText1ValueForAngular__update' + this.computeHash([]), () => this.getGemText1ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText1ValueForAngular__update' + this.computeHash([]), () => this.getGemText1ValueForAngular__update())
        )).then(__v => this.getGemText1ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText1ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText1Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getGemText2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getStateText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText2ValueForAngular__CachedResult: string = undefined;
    public getGemText2ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText2ValueForAngular__CachedResult === undefined) {
            this.getGemText2ValueForAngular__CachedResult = null;
            this.getGemText2ValueForAngular__update();
        }
        return this.getGemText2ValueForAngular__CachedResult;
    }

    public getGemText2ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText2ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText2ValueForAngular__update' + this.computeHash([]), () => this.getGemText2ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText2ValueForAngular__update' + this.computeHash([]), () => this.getGemText2ValueForAngular__update())
        )).then(__v => this.getGemText2ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText2ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText2Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public hasPackage(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getRunningMarkerLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPackageLabel(__regObsToDomainObj, __regObsToStateVar), "_packageLabel");
        return val_$;
    }

    private getRunningMarkerLabelForAngular__CachedResult: string = undefined;
    public getRunningMarkerLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningMarkerLabelForAngular__CachedResult === undefined) {
            this.getRunningMarkerLabelForAngular__CachedResult = null;
            this.getRunningMarkerLabelForAngular__update();
        }
        return this.getRunningMarkerLabelForAngular__CachedResult;
    }

    public getRunningMarkerLabelForAngular__update(): void {
        
        Promise.resolve(this.getRunningMarkerLabelForAngular(
            this.createDomainObserverRegisterFunction('getRunningMarkerLabelForAngular__update' + this.computeHash([]), () => this.getRunningMarkerLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningMarkerLabelForAngular__update' + this.computeHash([]), () => this.getRunningMarkerLabelForAngular__update())
        )).then(__v => this.getRunningMarkerLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningMarkerLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningMarkerLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunningMarkerColourName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPackageColour(__regObsToDomainObj, __regObsToStateVar), "_packageColour");
        return val_$;
    }

    private getRunningMarkerColourNameForAngular__CachedResult: string = undefined;
    public getRunningMarkerColourNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningMarkerColourNameForAngular__CachedResult === undefined) {
            this.getRunningMarkerColourNameForAngular__CachedResult = null;
            this.getRunningMarkerColourNameForAngular__update();
        }
        return this.getRunningMarkerColourNameForAngular__CachedResult;
    }

    public getRunningMarkerColourNameForAngular__update(): void {
        
        Promise.resolve(this.getRunningMarkerColourNameForAngular(
            this.createDomainObserverRegisterFunction('getRunningMarkerColourNameForAngular__update' + this.computeHash([]), () => this.getRunningMarkerColourNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningMarkerColourNameForAngular__update' + this.computeHash([]), () => this.getRunningMarkerColourNameForAngular__update())
        )).then(__v => this.getRunningMarkerColourNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningMarkerColourNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningMarkerColourName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasPackage(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getGuard3ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard3Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isRunning(__regObsToDomainObj, __regObsToStateVar);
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

    public isOverheated(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getGemText5Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getName(__regObsToDomainObj, __regObsToStateVar), "_name");
        return val_$;
    }

    private getGemText5ValueForAngular__CachedResult: string = undefined;
    public getGemText5ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText5ValueForAngular__CachedResult === undefined) {
            this.getGemText5ValueForAngular__CachedResult = null;
            this.getGemText5ValueForAngular__update();
        }
        return this.getGemText5ValueForAngular__CachedResult;
    }

    public getGemText5ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText5ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText5ValueForAngular__update' + this.computeHash([]), () => this.getGemText5ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText5ValueForAngular__update' + this.computeHash([]), () => this.getGemText5ValueForAngular__update())
        )).then(__v => this.getGemText5ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText5ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText5Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText6Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getStateText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText6ValueForAngular__CachedResult: string = undefined;
    public getGemText6ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText6ValueForAngular__CachedResult === undefined) {
            this.getGemText6ValueForAngular__CachedResult = null;
            this.getGemText6ValueForAngular__update();
        }
        return this.getGemText6ValueForAngular__CachedResult;
    }

    public getGemText6ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText6ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText6ValueForAngular__update' + this.computeHash([]), () => this.getGemText6ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText6ValueForAngular__update' + this.computeHash([]), () => this.getGemText6ValueForAngular__update())
        )).then(__v => this.getGemText6ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText6ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText6Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatedMarkerLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPackageLabel(__regObsToDomainObj, __regObsToStateVar), "_packageLabel");
        return val_$;
    }

    private getOverheatedMarkerLabelForAngular__CachedResult: string = undefined;
    public getOverheatedMarkerLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatedMarkerLabelForAngular__CachedResult === undefined) {
            this.getOverheatedMarkerLabelForAngular__CachedResult = null;
            this.getOverheatedMarkerLabelForAngular__update();
        }
        return this.getOverheatedMarkerLabelForAngular__CachedResult;
    }

    public getOverheatedMarkerLabelForAngular__update(): void {
        
        Promise.resolve(this.getOverheatedMarkerLabelForAngular(
            this.createDomainObserverRegisterFunction('getOverheatedMarkerLabelForAngular__update' + this.computeHash([]), () => this.getOverheatedMarkerLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatedMarkerLabelForAngular__update' + this.computeHash([]), () => this.getOverheatedMarkerLabelForAngular__update())
        )).then(__v => this.getOverheatedMarkerLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatedMarkerLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatedMarkerLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatedMarkerColourName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPackageColour(__regObsToDomainObj, __regObsToStateVar), "_packageColour");
        return val_$;
    }

    private getOverheatedMarkerColourNameForAngular__CachedResult: string = undefined;
    public getOverheatedMarkerColourNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatedMarkerColourNameForAngular__CachedResult === undefined) {
            this.getOverheatedMarkerColourNameForAngular__CachedResult = null;
            this.getOverheatedMarkerColourNameForAngular__update();
        }
        return this.getOverheatedMarkerColourNameForAngular__CachedResult;
    }

    public getOverheatedMarkerColourNameForAngular__update(): void {
        
        Promise.resolve(this.getOverheatedMarkerColourNameForAngular(
            this.createDomainObserverRegisterFunction('getOverheatedMarkerColourNameForAngular__update' + this.computeHash([]), () => this.getOverheatedMarkerColourNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatedMarkerColourNameForAngular__update' + this.computeHash([]), () => this.getOverheatedMarkerColourNameForAngular__update())
        )).then(__v => this.getOverheatedMarkerColourNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatedMarkerColourNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatedMarkerColourName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard7Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasPackage(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getGuard7ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard7Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard4Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isOverheated(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getGuard4ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard4Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public isIdle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getGemText9Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getName(__regObsToDomainObj, __regObsToStateVar), "_name");
        return val_$;
    }

    private getGemText9ValueForAngular__CachedResult: string = undefined;
    public getGemText9ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText9ValueForAngular__CachedResult === undefined) {
            this.getGemText9ValueForAngular__CachedResult = null;
            this.getGemText9ValueForAngular__update();
        }
        return this.getGemText9ValueForAngular__CachedResult;
    }

    public getGemText9ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText9ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText9ValueForAngular__update' + this.computeHash([]), () => this.getGemText9ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText9ValueForAngular__update' + this.computeHash([]), () => this.getGemText9ValueForAngular__update())
        )).then(__v => this.getGemText9ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText9ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText9Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText10Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getStateText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText10ValueForAngular__CachedResult: string = undefined;
    public getGemText10ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText10ValueForAngular__CachedResult === undefined) {
            this.getGemText10ValueForAngular__CachedResult = null;
            this.getGemText10ValueForAngular__update();
        }
        return this.getGemText10ValueForAngular__CachedResult;
    }

    public getGemText10ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText10ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText10ValueForAngular__update' + this.computeHash([]), () => this.getGemText10ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText10ValueForAngular__update' + this.computeHash([]), () => this.getGemText10ValueForAngular__update())
        )).then(__v => this.getGemText10ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText10ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText10Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIdleMarkerLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPackageLabel(__regObsToDomainObj, __regObsToStateVar), "_packageLabel");
        return val_$;
    }

    private getIdleMarkerLabelForAngular__CachedResult: string = undefined;
    public getIdleMarkerLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdleMarkerLabelForAngular__CachedResult === undefined) {
            this.getIdleMarkerLabelForAngular__CachedResult = null;
            this.getIdleMarkerLabelForAngular__update();
        }
        return this.getIdleMarkerLabelForAngular__CachedResult;
    }

    public getIdleMarkerLabelForAngular__update(): void {
        
        Promise.resolve(this.getIdleMarkerLabelForAngular(
            this.createDomainObserverRegisterFunction('getIdleMarkerLabelForAngular__update' + this.computeHash([]), () => this.getIdleMarkerLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdleMarkerLabelForAngular__update' + this.computeHash([]), () => this.getIdleMarkerLabelForAngular__update())
        )).then(__v => this.getIdleMarkerLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdleMarkerLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdleMarkerLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIdleMarkerColourName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPackageColour(__regObsToDomainObj, __regObsToStateVar), "_packageColour");
        return val_$;
    }

    private getIdleMarkerColourNameForAngular__CachedResult: string = undefined;
    public getIdleMarkerColourNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdleMarkerColourNameForAngular__CachedResult === undefined) {
            this.getIdleMarkerColourNameForAngular__CachedResult = null;
            this.getIdleMarkerColourNameForAngular__update();
        }
        return this.getIdleMarkerColourNameForAngular__CachedResult;
    }

    public getIdleMarkerColourNameForAngular__update(): void {
        
        Promise.resolve(this.getIdleMarkerColourNameForAngular(
            this.createDomainObserverRegisterFunction('getIdleMarkerColourNameForAngular__update' + this.computeHash([]), () => this.getIdleMarkerColourNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdleMarkerColourNameForAngular__update' + this.computeHash([]), () => this.getIdleMarkerColourNameForAngular__update())
        )).then(__v => this.getIdleMarkerColourNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdleMarkerColourNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdleMarkerColourName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard11Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasPackage(__regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard11ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard11ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard11ConditionForAngular__CachedResult === undefined) {
            this.getGuard11ConditionForAngular__CachedResult = null;
            this.getGuard11ConditionForAngular__update();
        }
        return this.getGuard11ConditionForAngular__CachedResult;
    }

    public getGuard11ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard11ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard11ConditionForAngular__update' + this.computeHash([]), () => this.getGuard11ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard11ConditionForAngular__update' + this.computeHash([]), () => this.getGuard11ConditionForAngular__update())
        )).then(__v => this.getGuard11ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard11ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard11Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard8Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isIdle(__regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard8ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard8ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard8ConditionForAngular__CachedResult === undefined) {
            this.getGuard8ConditionForAngular__CachedResult = null;
            this.getGuard8ConditionForAngular__update();
        }
        return this.getGuard8ConditionForAngular__CachedResult;
    }

    public getGuard8ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard8ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard8ConditionForAngular__update' + this.computeHash([]), () => this.getGuard8ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard8ConditionForAngular__update' + this.computeHash([]), () => this.getGuard8ConditionForAngular__update())
        )).then(__v => this.getGuard8ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard8ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard8Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    initPackageColour() {
        if (!this._packageColourSetExternally){
            this.setPackageColour("");
        }
    }

    initPackageLabel() {
        if (!this._packageLabelSetExternally){
            this.setPackageLabel("");
        }
        this.initPackageColour();
    }

    initState() {
        if (!this._stateSetExternally){
        }
        this.initPackageLabel();
    }

    initName() {
        if (!this._nameSetExternally){
        }
        this.initState();
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initName();
    }

    public destroy() {
    }
}
MachineBoxTOP["__class"] = "gui.MachineBoxTOP";



