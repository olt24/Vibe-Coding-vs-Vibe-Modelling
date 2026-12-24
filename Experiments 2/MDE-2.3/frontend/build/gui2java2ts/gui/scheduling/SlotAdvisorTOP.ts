/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemLineChartData } from '@umlp/charts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SlotAdvisorTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SlotAdvisorTOP.nextId++;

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
            let hash: number = SlotAdvisorTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.SlotAdvisor" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.SlotAdvisor" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _picked: (p1: string) => void;

    _pickedSetExternally: boolean;

    /*private*/ _duration: string;

    _durationSetExternally: boolean;

    /*private*/ _durationUnit: string;

    _durationUnitSetExternally: boolean;

    /*private*/ _peakStart: string;

    _peakStartSetExternally: boolean;

    /*private*/ _peakEnd: string;

    _peakEndSetExternally: boolean;

    public constructor() {
        if (this._picked === undefined) { this._picked = null; }
        this._pickedSetExternally = false;
        if (this._duration === undefined) { this._duration = null; }
        this._durationSetExternally = false;
        if (this._durationUnit === undefined) { this._durationUnit = null; }
        this._durationUnitSetExternally = false;
        if (this._peakStart === undefined) { this._peakStart = null; }
        this._peakStartSetExternally = false;
        if (this._peakEnd === undefined) { this._peakEnd = null; }
        this._peakEndSetExternally = false;
    }

    public getPicked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: string) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._picked));
    }

    private getPickedForAngular__CachedResult: (p1: string) => void = undefined;
    public getPickedForAngular__ChangeDetection(): (p1: string) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPickedForAngular__CachedResult === undefined) {
            this.getPickedForAngular__CachedResult = null;
            this.getPickedForAngular__update();
        }
        return this.getPickedForAngular__CachedResult;
    }

    public getPickedForAngular__update(): void {
        
        Promise.resolve(this.getPickedForAngular(
            this.createDomainObserverRegisterFunction('getPickedForAngular__update' + this.computeHash([]), () => this.getPickedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPickedForAngular__update' + this.computeHash([]), () => this.getPickedForAngular__update())
        )).then(__v => this.getPickedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPickedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: string) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getPicked(), "_picked")));
    }

    public notifyPickedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_picked", "gui.scheduling.SlotAdvisor" + this.uniqueIdentifier);
        this.getPickedForAngular__update();
    }

    public setPicked(val: (p1: string) => void) {
        this._pickedSetExternally = true;
        this._picked = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyPickedObservers();
    }

    setPickedInternal(val: (p1: string) => void) {
        this._picked = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public getDuration(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._duration;
    }

    private getDurationForAngular__CachedResult: string = undefined;
    public getDurationForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationForAngular__CachedResult === undefined) {
            this.getDurationForAngular__CachedResult = null;
            this.getDurationForAngular__update();
        }
        return this.getDurationForAngular__CachedResult;
    }

    public getDurationForAngular__update(): void {
        
        Promise.resolve(this.getDurationForAngular(
            this.createDomainObserverRegisterFunction('getDurationForAngular__update' + this.computeHash([]), () => this.getDurationForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationForAngular__update' + this.computeHash([]), () => this.getDurationForAngular__update())
        )).then(__v => this.getDurationForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration");
    }

    public notifyDurationObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_duration", "gui.scheduling.SlotAdvisor" + this.uniqueIdentifier);
        this.getDurationForAngular__update();
    }

    public setDuration(val: string) {
        this._durationSetExternally = true;
        this._duration = val;
        this.notifyDurationObservers();
    }

    setDurationInternal(val: string) {
        this._duration = val;
    }

    public getDurationUnit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._durationUnit;
    }

    private getDurationUnitForAngular__CachedResult: string = undefined;
    public getDurationUnitForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitForAngular__CachedResult === undefined) {
            this.getDurationUnitForAngular__CachedResult = null;
            this.getDurationUnitForAngular__update();
        }
        return this.getDurationUnitForAngular__CachedResult;
    }

    public getDurationUnitForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitForAngular__update' + this.computeHash([]), () => this.getDurationUnitForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitForAngular__update' + this.computeHash([]), () => this.getDurationUnitForAngular__update())
        )).then(__v => this.getDurationUnitForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationUnitForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit");
    }

    public notifyDurationUnitObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_durationUnit", "gui.scheduling.SlotAdvisor" + this.uniqueIdentifier);
        this.getDurationUnitForAngular__update();
    }

    public setDurationUnit(val: string) {
        this._durationUnitSetExternally = true;
        this._durationUnit = val;
        this.notifyDurationUnitObservers();
    }

    setDurationUnitInternal(val: string) {
        this._durationUnit = val;
    }

    public getPeakStart(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._peakStart;
    }

    private getPeakStartForAngular__CachedResult: string = undefined;
    public getPeakStartForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakStartForAngular__CachedResult === undefined) {
            this.getPeakStartForAngular__CachedResult = null;
            this.getPeakStartForAngular__update();
        }
        return this.getPeakStartForAngular__CachedResult;
    }

    public getPeakStartForAngular__update(): void {
        
        Promise.resolve(this.getPeakStartForAngular(
            this.createDomainObserverRegisterFunction('getPeakStartForAngular__update' + this.computeHash([]), () => this.getPeakStartForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakStartForAngular__update' + this.computeHash([]), () => this.getPeakStartForAngular__update())
        )).then(__v => this.getPeakStartForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakStartForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart");
    }

    public notifyPeakStartObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_peakStart", "gui.scheduling.SlotAdvisor" + this.uniqueIdentifier);
        this.getPeakStartForAngular__update();
    }

    public setPeakStart(val: string) {
        this._peakStartSetExternally = true;
        this._peakStart = val;
        this.notifyPeakStartObservers();
    }

    setPeakStartInternal(val: string) {
        this._peakStart = val;
    }

    public getPeakEnd(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._peakEnd;
    }

    private getPeakEndForAngular__CachedResult: string = undefined;
    public getPeakEndForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakEndForAngular__CachedResult === undefined) {
            this.getPeakEndForAngular__CachedResult = null;
            this.getPeakEndForAngular__update();
        }
        return this.getPeakEndForAngular__CachedResult;
    }

    public getPeakEndForAngular__update(): void {
        
        Promise.resolve(this.getPeakEndForAngular(
            this.createDomainObserverRegisterFunction('getPeakEndForAngular__update' + this.computeHash([]), () => this.getPeakEndForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakEndForAngular__update' + this.computeHash([]), () => this.getPeakEndForAngular__update())
        )).then(__v => this.getPeakEndForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakEndForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd");
    }

    public notifyPeakEndObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_peakEnd", "gui.scheduling.SlotAdvisor" + this.uniqueIdentifier);
        this.getPeakEndForAngular__update();
    }

    public setPeakEnd(val: string) {
        this._peakEndSetExternally = true;
        this._peakEnd = val;
        this.notifyPeakEndObservers();
    }

    setPeakEndInternal(val: string) {
        this._peakEnd = val;
    }

    public getAdvisorTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Suggested slots";
        return val_$;
    }

    private getAdvisorTitleValueForAngular__CachedResult: string = undefined;
    public getAdvisorTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAdvisorTitleValueForAngular__CachedResult === undefined) {
            this.getAdvisorTitleValueForAngular__CachedResult = null;
            this.getAdvisorTitleValueForAngular__update();
        }
        return this.getAdvisorTitleValueForAngular__CachedResult;
    }

    public getAdvisorTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getAdvisorTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getAdvisorTitleValueForAngular__update' + this.computeHash([]), () => this.getAdvisorTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAdvisorTitleValueForAngular__update' + this.computeHash([]), () => this.getAdvisorTitleValueForAngular__update())
        )).then(__v => this.getAdvisorTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAdvisorTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAdvisorTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakStartInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Peak from";
        return val_$;
    }

    private getPeakStartInputLabelTextForAngular__CachedResult: string = undefined;
    public getPeakStartInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakStartInputLabelTextForAngular__CachedResult === undefined) {
            this.getPeakStartInputLabelTextForAngular__CachedResult = null;
            this.getPeakStartInputLabelTextForAngular__update();
        }
        return this.getPeakStartInputLabelTextForAngular__CachedResult;
    }

    public getPeakStartInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getPeakStartInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getPeakStartInputLabelTextForAngular__update' + this.computeHash([]), () => this.getPeakStartInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakStartInputLabelTextForAngular__update' + this.computeHash([]), () => this.getPeakStartInputLabelTextForAngular__update())
        )).then(__v => this.getPeakStartInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakStartInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakStartInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakStartInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "time";
        return val_$;
    }

    private getPeakStartInputInputTypeForAngular__CachedResult: string = undefined;
    public getPeakStartInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakStartInputInputTypeForAngular__CachedResult === undefined) {
            this.getPeakStartInputInputTypeForAngular__CachedResult = null;
            this.getPeakStartInputInputTypeForAngular__update();
        }
        return this.getPeakStartInputInputTypeForAngular__CachedResult;
    }

    public getPeakStartInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getPeakStartInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getPeakStartInputInputTypeForAngular__update' + this.computeHash([]), () => this.getPeakStartInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakStartInputInputTypeForAngular__update' + this.computeHash([]), () => this.getPeakStartInputInputTypeForAngular__update())
        )).then(__v => this.getPeakStartInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakStartInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakStartInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakStartInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart");
        return val_$;
    }

    private getPeakStartInputEntryForAngular__CachedResult: string = undefined;
    public getPeakStartInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakStartInputEntryForAngular__CachedResult === undefined) {
            this.getPeakStartInputEntryForAngular__CachedResult = null;
            this.getPeakStartInputEntryForAngular__update();
        }
        return this.getPeakStartInputEntryForAngular__CachedResult;
    }

    public getPeakStartInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getPeakStartInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getPeakStartInputEntryForAngular__update' + this.computeHash([]), () => this.getPeakStartInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakStartInputEntryForAngular__update' + this.computeHash([]), () => this.getPeakStartInputEntryForAngular__update())
        )).then(__v => this.getPeakStartInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakStartInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakStartInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertPeakStartInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setPeakStartInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertPeakStartInputEntry(conv_val_$);
        this.setPeakStart(val_$);
    }

    public getPeakStartInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14ch";
        return val_$;
    }

    private getPeakStartInputWidthForAngular__CachedResult: string = undefined;
    public getPeakStartInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakStartInputWidthForAngular__CachedResult === undefined) {
            this.getPeakStartInputWidthForAngular__CachedResult = null;
            this.getPeakStartInputWidthForAngular__update();
        }
        return this.getPeakStartInputWidthForAngular__CachedResult;
    }

    public getPeakStartInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getPeakStartInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getPeakStartInputWidthForAngular__update' + this.computeHash([]), () => this.getPeakStartInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakStartInputWidthForAngular__update' + this.computeHash([]), () => this.getPeakStartInputWidthForAngular__update())
        )).then(__v => this.getPeakStartInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakStartInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakStartInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakEndInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Peak to";
        return val_$;
    }

    private getPeakEndInputLabelTextForAngular__CachedResult: string = undefined;
    public getPeakEndInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakEndInputLabelTextForAngular__CachedResult === undefined) {
            this.getPeakEndInputLabelTextForAngular__CachedResult = null;
            this.getPeakEndInputLabelTextForAngular__update();
        }
        return this.getPeakEndInputLabelTextForAngular__CachedResult;
    }

    public getPeakEndInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getPeakEndInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getPeakEndInputLabelTextForAngular__update' + this.computeHash([]), () => this.getPeakEndInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakEndInputLabelTextForAngular__update' + this.computeHash([]), () => this.getPeakEndInputLabelTextForAngular__update())
        )).then(__v => this.getPeakEndInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakEndInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakEndInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakEndInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "time";
        return val_$;
    }

    private getPeakEndInputInputTypeForAngular__CachedResult: string = undefined;
    public getPeakEndInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakEndInputInputTypeForAngular__CachedResult === undefined) {
            this.getPeakEndInputInputTypeForAngular__CachedResult = null;
            this.getPeakEndInputInputTypeForAngular__update();
        }
        return this.getPeakEndInputInputTypeForAngular__CachedResult;
    }

    public getPeakEndInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getPeakEndInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getPeakEndInputInputTypeForAngular__update' + this.computeHash([]), () => this.getPeakEndInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakEndInputInputTypeForAngular__update' + this.computeHash([]), () => this.getPeakEndInputInputTypeForAngular__update())
        )).then(__v => this.getPeakEndInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakEndInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakEndInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakEndInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd");
        return val_$;
    }

    private getPeakEndInputEntryForAngular__CachedResult: string = undefined;
    public getPeakEndInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakEndInputEntryForAngular__CachedResult === undefined) {
            this.getPeakEndInputEntryForAngular__CachedResult = null;
            this.getPeakEndInputEntryForAngular__update();
        }
        return this.getPeakEndInputEntryForAngular__CachedResult;
    }

    public getPeakEndInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getPeakEndInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getPeakEndInputEntryForAngular__update' + this.computeHash([]), () => this.getPeakEndInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakEndInputEntryForAngular__update' + this.computeHash([]), () => this.getPeakEndInputEntryForAngular__update())
        )).then(__v => this.getPeakEndInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakEndInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakEndInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertPeakEndInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setPeakEndInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertPeakEndInputEntry(conv_val_$);
        this.setPeakEnd(val_$);
    }

    public getPeakEndInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14ch";
        return val_$;
    }

    private getPeakEndInputWidthForAngular__CachedResult: string = undefined;
    public getPeakEndInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakEndInputWidthForAngular__CachedResult === undefined) {
            this.getPeakEndInputWidthForAngular__CachedResult = null;
            this.getPeakEndInputWidthForAngular__update();
        }
        return this.getPeakEndInputWidthForAngular__CachedResult;
    }

    public getPeakEndInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getPeakEndInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getPeakEndInputWidthForAngular__update' + this.computeHash([]), () => this.getPeakEndInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakEndInputWidthForAngular__update' + this.computeHash([]), () => this.getPeakEndInputWidthForAngular__update())
        )).then(__v => this.getPeakEndInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakEndInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakEndInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWindowRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getWindowRowHeightForAngular__CachedResult: string = undefined;
    public getWindowRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWindowRowHeightForAngular__CachedResult === undefined) {
            this.getWindowRowHeightForAngular__CachedResult = null;
            this.getWindowRowHeightForAngular__update();
        }
        return this.getWindowRowHeightForAngular__CachedResult;
    }

    public getWindowRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getWindowRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getWindowRowHeightForAngular__update' + this.computeHash([]), () => this.getWindowRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWindowRowHeightForAngular__update' + this.computeHash([]), () => this.getWindowRowHeightForAngular__update())
        )).then(__v => this.getWindowRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWindowRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWindowRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWindowRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getWindowRowColGapForAngular__CachedResult: string = undefined;
    public getWindowRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWindowRowColGapForAngular__CachedResult === undefined) {
            this.getWindowRowColGapForAngular__CachedResult = null;
            this.getWindowRowColGapForAngular__update();
        }
        return this.getWindowRowColGapForAngular__CachedResult;
    }

    public getWindowRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getWindowRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getWindowRowColGapForAngular__update' + this.computeHash([]), () => this.getWindowRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWindowRowColGapForAngular__update' + this.computeHash([]), () => this.getWindowRowColGapForAngular__update())
        )).then(__v => this.getWindowRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWindowRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWindowRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public lacksWindow(val_$_$0: string, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getWindowHintValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Enter the peak window to see suggestions";
        return val_$;
    }

    private getWindowHintValueForAngular__CachedResult: string = undefined;
    public getWindowHintValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWindowHintValueForAngular__CachedResult === undefined) {
            this.getWindowHintValueForAngular__CachedResult = null;
            this.getWindowHintValueForAngular__update();
        }
        return this.getWindowHintValueForAngular__CachedResult;
    }

    public getWindowHintValueForAngular__update(): void {
        
        Promise.resolve(this.getWindowHintValueForAngular(
            this.createDomainObserverRegisterFunction('getWindowHintValueForAngular__update' + this.computeHash([]), () => this.getWindowHintValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWindowHintValueForAngular__update' + this.computeHash([]), () => this.getWindowHintValueForAngular__update())
        )).then(__v => this.getWindowHintValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWindowHintValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWindowHintValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.lacksWindow(__regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToDomainObj, __regObsToStateVar);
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

    public hasWindow(val_$_$0: string, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public async getProfileData(val_$_$0: string, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        return null;
    }

    public async getProfileChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        if (false){
            return null;
        }
        const val_$: GemLineChartData = await this.getProfileData(__regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getProfileChartDataForAngular__CachedResult: GemLineChartData = undefined;
    public getProfileChartDataForAngular__ChangeDetection(): GemLineChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProfileChartDataForAngular__CachedResult === undefined) {
            this.getProfileChartDataForAngular__CachedResult = null;
            this.getProfileChartDataForAngular__update();
        }
        return this.getProfileChartDataForAngular__CachedResult;
    }

    public getProfileChartDataForAngular__update(): void {
        
        Promise.resolve(this.getProfileChartDataForAngular(
            this.createDomainObserverRegisterFunction('getProfileChartDataForAngular__update' + this.computeHash([]), () => this.getProfileChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProfileChartDataForAngular__update' + this.computeHash([]), () => this.getProfileChartDataForAngular__update())
        )).then(__v => this.getProfileChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getProfileChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        return await this.getProfileChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProfileChartMinValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 0;
        return val_$;
    }

    private getProfileChartMinValueForAngular__CachedResult: number = undefined;
    public getProfileChartMinValueForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProfileChartMinValueForAngular__CachedResult === undefined) {
            this.getProfileChartMinValueForAngular__CachedResult = null;
            this.getProfileChartMinValueForAngular__update();
        }
        return this.getProfileChartMinValueForAngular__CachedResult;
    }

    public getProfileChartMinValueForAngular__update(): void {
        
        Promise.resolve(this.getProfileChartMinValueForAngular(
            this.createDomainObserverRegisterFunction('getProfileChartMinValueForAngular__update' + this.computeHash([]), () => this.getProfileChartMinValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProfileChartMinValueForAngular__update' + this.computeHash([]), () => this.getProfileChartMinValueForAngular__update())
        )).then(__v => this.getProfileChartMinValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProfileChartMinValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getProfileChartMinValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProfileChartMaxValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 100;
        return val_$;
    }

    private getProfileChartMaxValueForAngular__CachedResult: number = undefined;
    public getProfileChartMaxValueForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProfileChartMaxValueForAngular__CachedResult === undefined) {
            this.getProfileChartMaxValueForAngular__CachedResult = null;
            this.getProfileChartMaxValueForAngular__update();
        }
        return this.getProfileChartMaxValueForAngular__CachedResult;
    }

    public getProfileChartMaxValueForAngular__update(): void {
        
        Promise.resolve(this.getProfileChartMaxValueForAngular(
            this.createDomainObserverRegisterFunction('getProfileChartMaxValueForAngular__update' + this.computeHash([]), () => this.getProfileChartMaxValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProfileChartMaxValueForAngular__update' + this.computeHash([]), () => this.getProfileChartMaxValueForAngular__update())
        )).then(__v => this.getProfileChartMaxValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProfileChartMaxValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getProfileChartMaxValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasWindow(__regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToDomainObj, __regObsToStateVar);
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

    public async getBestText(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getBestTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getBestText(__regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration"), __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit"), __regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getBestTextValueForAngular__CachedResult: string = undefined;
    public getBestTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestTextValueForAngular__CachedResult === undefined) {
            this.getBestTextValueForAngular__CachedResult = null;
            this.getBestTextValueForAngular__update();
        }
        return this.getBestTextValueForAngular__CachedResult;
    }

    public getBestTextValueForAngular__update(): void {
        
        Promise.resolve(this.getBestTextValueForAngular(
            this.createDomainObserverRegisterFunction('getBestTextValueForAngular__update' + this.computeHash([]), () => this.getBestTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestTextValueForAngular__update' + this.computeHash([]), () => this.getBestTextValueForAngular__update())
        )).then(__v => this.getBestTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getBestTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getBestTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async pickBest(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getBestButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Pick best";
        return val_$;
    }

    private getBestButtonLabelForAngular__CachedResult: string = undefined;
    public getBestButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestButtonLabelForAngular__CachedResult === undefined) {
            this.getBestButtonLabelForAngular__CachedResult = null;
            this.getBestButtonLabelForAngular__update();
        }
        return this.getBestButtonLabelForAngular__CachedResult;
    }

    public getBestButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getBestButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getBestButtonLabelForAngular__update' + this.computeHash([]), () => this.getBestButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestButtonLabelForAngular__update' + this.computeHash([]), () => this.getBestButtonLabelForAngular__update())
        )).then(__v => this.getBestButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async bestButtonLeftClick(event_$: void) {
        if (await this.pickBest() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.pickBest()));
        }
    }

    public getBestRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBestRowHeightForAngular__CachedResult: string = undefined;
    public getBestRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowHeightForAngular__CachedResult === undefined) {
            this.getBestRowHeightForAngular__CachedResult = null;
            this.getBestRowHeightForAngular__update();
        }
        return this.getBestRowHeightForAngular__CachedResult;
    }

    public getBestRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getBestRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getBestRowHeightForAngular__update' + this.computeHash([]), () => this.getBestRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowHeightForAngular__update' + this.computeHash([]), () => this.getBestRowHeightForAngular__update())
        )).then(__v => this.getBestRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestRowHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "space-between";
        return val_$;
    }

    private getBestRowHAlignForAngular__CachedResult: string = undefined;
    public getBestRowHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowHAlignForAngular__CachedResult === undefined) {
            this.getBestRowHAlignForAngular__CachedResult = null;
            this.getBestRowHAlignForAngular__update();
        }
        return this.getBestRowHAlignForAngular__CachedResult;
    }

    public getBestRowHAlignForAngular__update(): void {
        
        Promise.resolve(this.getBestRowHAlignForAngular(
            this.createDomainObserverRegisterFunction('getBestRowHAlignForAngular__update' + this.computeHash([]), () => this.getBestRowHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowHAlignForAngular__update' + this.computeHash([]), () => this.getBestRowHAlignForAngular__update())
        )).then(__v => this.getBestRowHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getBestRowColGapForAngular__CachedResult: string = undefined;
    public getBestRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowColGapForAngular__CachedResult === undefined) {
            this.getBestRowColGapForAngular__CachedResult = null;
            this.getBestRowColGapForAngular__update();
        }
        return this.getBestRowColGapForAngular__CachedResult;
    }

    public getBestRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getBestRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getBestRowColGapForAngular__update' + this.computeHash([]), () => this.getBestRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowColGapForAngular__update' + this.computeHash([]), () => this.getBestRowColGapForAngular__update())
        )).then(__v => this.getBestRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasWindow(__regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToDomainObj, __regObsToStateVar);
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

    public async hasAlternative(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async getAlternativeText(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getAlternativeTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getAlternativeText(__regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration"), __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit"), __regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getAlternativeTextValueForAngular__CachedResult: string = undefined;
    public getAlternativeTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAlternativeTextValueForAngular__CachedResult === undefined) {
            this.getAlternativeTextValueForAngular__CachedResult = null;
            this.getAlternativeTextValueForAngular__update();
        }
        return this.getAlternativeTextValueForAngular__CachedResult;
    }

    public getAlternativeTextValueForAngular__update(): void {
        
        Promise.resolve(this.getAlternativeTextValueForAngular(
            this.createDomainObserverRegisterFunction('getAlternativeTextValueForAngular__update' + this.computeHash([]), () => this.getAlternativeTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAlternativeTextValueForAngular__update' + this.computeHash([]), () => this.getAlternativeTextValueForAngular__update())
        )).then(__v => this.getAlternativeTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getAlternativeTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getAlternativeTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async pickAlternative(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getAlternativeButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Pick alternative";
        return val_$;
    }

    private getAlternativeButtonLabelForAngular__CachedResult: string = undefined;
    public getAlternativeButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAlternativeButtonLabelForAngular__CachedResult === undefined) {
            this.getAlternativeButtonLabelForAngular__CachedResult = null;
            this.getAlternativeButtonLabelForAngular__update();
        }
        return this.getAlternativeButtonLabelForAngular__CachedResult;
    }

    public getAlternativeButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getAlternativeButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getAlternativeButtonLabelForAngular__update' + this.computeHash([]), () => this.getAlternativeButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAlternativeButtonLabelForAngular__update' + this.computeHash([]), () => this.getAlternativeButtonLabelForAngular__update())
        )).then(__v => this.getAlternativeButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAlternativeButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAlternativeButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async alternativeButtonLeftClick(event_$: void) {
        if (await this.pickAlternative() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.pickAlternative()));
        }
    }

    public getAlternativeRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getAlternativeRowHeightForAngular__CachedResult: string = undefined;
    public getAlternativeRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAlternativeRowHeightForAngular__CachedResult === undefined) {
            this.getAlternativeRowHeightForAngular__CachedResult = null;
            this.getAlternativeRowHeightForAngular__update();
        }
        return this.getAlternativeRowHeightForAngular__CachedResult;
    }

    public getAlternativeRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getAlternativeRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getAlternativeRowHeightForAngular__update' + this.computeHash([]), () => this.getAlternativeRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAlternativeRowHeightForAngular__update' + this.computeHash([]), () => this.getAlternativeRowHeightForAngular__update())
        )).then(__v => this.getAlternativeRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAlternativeRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAlternativeRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getAlternativeRowHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "space-between";
        return val_$;
    }

    private getAlternativeRowHAlignForAngular__CachedResult: string = undefined;
    public getAlternativeRowHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAlternativeRowHAlignForAngular__CachedResult === undefined) {
            this.getAlternativeRowHAlignForAngular__CachedResult = null;
            this.getAlternativeRowHAlignForAngular__update();
        }
        return this.getAlternativeRowHAlignForAngular__CachedResult;
    }

    public getAlternativeRowHAlignForAngular__update(): void {
        
        Promise.resolve(this.getAlternativeRowHAlignForAngular(
            this.createDomainObserverRegisterFunction('getAlternativeRowHAlignForAngular__update' + this.computeHash([]), () => this.getAlternativeRowHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAlternativeRowHAlignForAngular__update' + this.computeHash([]), () => this.getAlternativeRowHAlignForAngular__update())
        )).then(__v => this.getAlternativeRowHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAlternativeRowHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAlternativeRowHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getAlternativeRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getAlternativeRowColGapForAngular__CachedResult: string = undefined;
    public getAlternativeRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAlternativeRowColGapForAngular__CachedResult === undefined) {
            this.getAlternativeRowColGapForAngular__CachedResult = null;
            this.getAlternativeRowColGapForAngular__update();
        }
        return this.getAlternativeRowColGapForAngular__CachedResult;
    }

    public getAlternativeRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getAlternativeRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getAlternativeRowColGapForAngular__update' + this.computeHash([]), () => this.getAlternativeRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAlternativeRowColGapForAngular__update' + this.computeHash([]), () => this.getAlternativeRowColGapForAngular__update())
        )).then(__v => this.getAlternativeRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAlternativeRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAlternativeRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.hasAlternative(__regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration"), __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit"), __regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToDomainObj, __regObsToStateVar);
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

    public getAdvisorBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getAdvisorBoxHeightForAngular__CachedResult: string = undefined;
    public getAdvisorBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAdvisorBoxHeightForAngular__CachedResult === undefined) {
            this.getAdvisorBoxHeightForAngular__CachedResult = null;
            this.getAdvisorBoxHeightForAngular__update();
        }
        return this.getAdvisorBoxHeightForAngular__CachedResult;
    }

    public getAdvisorBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getAdvisorBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getAdvisorBoxHeightForAngular__update' + this.computeHash([]), () => this.getAdvisorBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAdvisorBoxHeightForAngular__update' + this.computeHash([]), () => this.getAdvisorBoxHeightForAngular__update())
        )).then(__v => this.getAdvisorBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAdvisorBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAdvisorBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getAdvisorBoxRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getAdvisorBoxRowGapForAngular__CachedResult: string = undefined;
    public getAdvisorBoxRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAdvisorBoxRowGapForAngular__CachedResult === undefined) {
            this.getAdvisorBoxRowGapForAngular__CachedResult = null;
            this.getAdvisorBoxRowGapForAngular__update();
        }
        return this.getAdvisorBoxRowGapForAngular__CachedResult;
    }

    public getAdvisorBoxRowGapForAngular__update(): void {
        
        Promise.resolve(this.getAdvisorBoxRowGapForAngular(
            this.createDomainObserverRegisterFunction('getAdvisorBoxRowGapForAngular__update' + this.computeHash([]), () => this.getAdvisorBoxRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAdvisorBoxRowGapForAngular__update' + this.computeHash([]), () => this.getAdvisorBoxRowGapForAngular__update())
        )).then(__v => this.getAdvisorBoxRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAdvisorBoxRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAdvisorBoxRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    initPeakEnd() {
        if (!this._peakEndSetExternally){
            this.setPeakEnd("1970-01-01T16:00");
        }
    }

    initPeakStart() {
        if (!this._peakStartSetExternally){
            this.setPeakStart("1970-01-01T08:00");
        }
        this.initPeakEnd();
    }

    initDurationUnit() {
        if (!this._durationUnitSetExternally){
            this.setDurationUnit("MINUTES");
        }
        this.initPeakStart();
    }

    initDuration() {
        if (!this._durationSetExternally){
            this.setDuration("");
        }
        this.initDurationUnit();
    }

    initPicked() {
        if (!this._pickedSetExternally){
        }
        this.initDuration();
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initPicked();
    }

    public destroy() {
    }
}
SlotAdvisorTOP["__class"] = "gui.scheduling.SlotAdvisorTOP";



