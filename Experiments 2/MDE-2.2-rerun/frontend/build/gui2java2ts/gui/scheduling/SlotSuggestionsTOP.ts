/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemLineChartData } from '@umlp/charts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SlotSuggestionsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SlotSuggestionsTOP.nextId++;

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
            let hash: number = SlotSuggestionsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.SlotSuggestions" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.SlotSuggestions" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _duration: string;

    _durationSetExternally: boolean;

    /*private*/ _durationUnit: string;

    _durationUnitSetExternally: boolean;

    /*private*/ _picked: (p1: string) => void;

    _pickedSetExternally: boolean;

    /*private*/ _peakStart: string;

    _peakStartSetExternally: boolean;

    /*private*/ _peakEnd: string;

    _peakEndSetExternally: boolean;

    public constructor() {
        if (this._duration === undefined) { this._duration = null; }
        this._durationSetExternally = false;
        if (this._durationUnit === undefined) { this._durationUnit = null; }
        this._durationUnitSetExternally = false;
        if (this._picked === undefined) { this._picked = null; }
        this._pickedSetExternally = false;
        if (this._peakStart === undefined) { this._peakStart = null; }
        this._peakStartSetExternally = false;
        if (this._peakEnd === undefined) { this._peakEnd = null; }
        this._peakEndSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_duration", "gui.scheduling.SlotSuggestions" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_durationUnit", "gui.scheduling.SlotSuggestions" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_picked", "gui.scheduling.SlotSuggestions" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_peakStart", "gui.scheduling.SlotSuggestions" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_peakEnd", "gui.scheduling.SlotSuggestions" + this.uniqueIdentifier);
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

    public getSlotsTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Maintenance slot suggestions";
        return val_$;
    }

    private getSlotsTitleValueForAngular__CachedResult: string = undefined;
    public getSlotsTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotsTitleValueForAngular__CachedResult === undefined) {
            this.getSlotsTitleValueForAngular__CachedResult = null;
            this.getSlotsTitleValueForAngular__update();
        }
        return this.getSlotsTitleValueForAngular__CachedResult;
    }

    public getSlotsTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getSlotsTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getSlotsTitleValueForAngular__update' + this.computeHash([]), () => this.getSlotsTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotsTitleValueForAngular__update' + this.computeHash([]), () => this.getSlotsTitleValueForAngular__update())
        )).then(__v => this.getSlotsTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotsTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotsTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotsTitleHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSlotsTitleHeightForAngular__CachedResult: string = undefined;
    public getSlotsTitleHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotsTitleHeightForAngular__CachedResult === undefined) {
            this.getSlotsTitleHeightForAngular__CachedResult = null;
            this.getSlotsTitleHeightForAngular__update();
        }
        return this.getSlotsTitleHeightForAngular__CachedResult;
    }

    public getSlotsTitleHeightForAngular__update(): void {
        
        Promise.resolve(this.getSlotsTitleHeightForAngular(
            this.createDomainObserverRegisterFunction('getSlotsTitleHeightForAngular__update' + this.computeHash([]), () => this.getSlotsTitleHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotsTitleHeightForAngular__update' + this.computeHash([]), () => this.getSlotsTitleHeightForAngular__update())
        )).then(__v => this.getSlotsTitleHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotsTitleHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotsTitleHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakStartInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "9rem";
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

    public getPeakEndInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "9rem";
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

    public getPeakRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getPeakRowColGapForAngular__CachedResult: string = undefined;
    public getPeakRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakRowColGapForAngular__CachedResult === undefined) {
            this.getPeakRowColGapForAngular__CachedResult = null;
            this.getPeakRowColGapForAngular__update();
        }
        return this.getPeakRowColGapForAngular__CachedResult;
    }

    public getPeakRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getPeakRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getPeakRowColGapForAngular__update' + this.computeHash([]), () => this.getPeakRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakRowColGapForAngular__update' + this.computeHash([]), () => this.getPeakRowColGapForAngular__update())
        )).then(__v => this.getPeakRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getPeakRowRowGapForAngular__CachedResult: string = undefined;
    public getPeakRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakRowRowGapForAngular__CachedResult === undefined) {
            this.getPeakRowRowGapForAngular__CachedResult = null;
            this.getPeakRowRowGapForAngular__update();
        }
        return this.getPeakRowRowGapForAngular__CachedResult;
    }

    public getPeakRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getPeakRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getPeakRowRowGapForAngular__update' + this.computeHash([]), () => this.getPeakRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakRowRowGapForAngular__update' + this.computeHash([]), () => this.getPeakRowRowGapForAngular__update())
        )).then(__v => this.getPeakRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getPeakRowWrapForAngular__CachedResult: string = undefined;
    public getPeakRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakRowWrapForAngular__CachedResult === undefined) {
            this.getPeakRowWrapForAngular__CachedResult = null;
            this.getPeakRowWrapForAngular__update();
        }
        return this.getPeakRowWrapForAngular__CachedResult;
    }

    public getPeakRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getPeakRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getPeakRowWrapForAngular__update' + this.computeHash([]), () => this.getPeakRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakRowWrapForAngular__update' + this.computeHash([]), () => this.getPeakRowWrapForAngular__update())
        )).then(__v => this.getPeakRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPeakRowHeightForAngular__CachedResult: string = undefined;
    public getPeakRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakRowHeightForAngular__CachedResult === undefined) {
            this.getPeakRowHeightForAngular__CachedResult = null;
            this.getPeakRowHeightForAngular__update();
        }
        return this.getPeakRowHeightForAngular__CachedResult;
    }

    public getPeakRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getPeakRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getPeakRowHeightForAngular__update' + this.computeHash([]), () => this.getPeakRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakRowHeightForAngular__update' + this.computeHash([]), () => this.getPeakRowHeightForAngular__update())
        )).then(__v => this.getPeakRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public isWindow(val_$_$0: string, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public async profileData(val_$_$0: string, val_$_$1: string, 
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
        const val_$: GemLineChartData = await this.profileData(__regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToDomainObj, __regObsToStateVar);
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

    public getProfileChartShowConfig(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = false;
        return val_$;
    }

    private getProfileChartShowConfigForAngular__CachedResult: boolean = undefined;
    public getProfileChartShowConfigForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProfileChartShowConfigForAngular__CachedResult === undefined) {
            this.getProfileChartShowConfigForAngular__CachedResult = null;
            this.getProfileChartShowConfigForAngular__update();
        }
        return this.getProfileChartShowConfigForAngular__CachedResult;
    }

    public getProfileChartShowConfigForAngular__update(): void {
        
        Promise.resolve(this.getProfileChartShowConfigForAngular(
            this.createDomainObserverRegisterFunction('getProfileChartShowConfigForAngular__update' + this.computeHash([]), () => this.getProfileChartShowConfigForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProfileChartShowConfigForAngular__update' + this.computeHash([]), () => this.getProfileChartShowConfigForAngular__update())
        )).then(__v => this.getProfileChartShowConfigForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProfileChartShowConfigForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getProfileChartShowConfig(__regObsToDomainObj, __regObsToStateVar);
    }

    public bestLabel(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getBestTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.bestLabel(__regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration"), __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit"), __regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getBestTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestTextWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBestTextWidthForAngular__CachedResult: string = undefined;
    public getBestTextWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestTextWidthForAngular__CachedResult === undefined) {
            this.getBestTextWidthForAngular__CachedResult = null;
            this.getBestTextWidthForAngular__update();
        }
        return this.getBestTextWidthForAngular__CachedResult;
    }

    public getBestTextWidthForAngular__update(): void {
        
        Promise.resolve(this.getBestTextWidthForAngular(
            this.createDomainObserverRegisterFunction('getBestTextWidthForAngular__update' + this.computeHash([]), () => this.getBestTextWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestTextWidthForAngular__update' + this.computeHash([]), () => this.getBestTextWidthForAngular__update())
        )).then(__v => this.getBestTextWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestTextWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestTextWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBestTextHeightForAngular__CachedResult: string = undefined;
    public getBestTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestTextHeightForAngular__CachedResult === undefined) {
            this.getBestTextHeightForAngular__CachedResult = null;
            this.getBestTextHeightForAngular__update();
        }
        return this.getBestTextHeightForAngular__CachedResult;
    }

    public getBestTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getBestTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getBestTextHeightForAngular__update' + this.computeHash([]), () => this.getBestTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestTextHeightForAngular__update' + this.computeHash([]), () => this.getBestTextHeightForAngular__update())
        )).then(__v => this.getBestTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public pickBest(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getBestButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Use best slot";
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

    public bestButtonLeftClick(event_$: void) {
        if (this.pickBest(this.getDuration(), this.getDurationUnit(), this.getPeakStart(), this.getPeakEnd()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.pickBest(this.getDuration(), this.getDurationUnit(), this.getPeakStart(), this.getPeakEnd()));
        }
    }

    public getBestRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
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

    public getBestRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getBestRowRowGapForAngular__CachedResult: string = undefined;
    public getBestRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowRowGapForAngular__CachedResult === undefined) {
            this.getBestRowRowGapForAngular__CachedResult = null;
            this.getBestRowRowGapForAngular__update();
        }
        return this.getBestRowRowGapForAngular__CachedResult;
    }

    public getBestRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getBestRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getBestRowRowGapForAngular__update' + this.computeHash([]), () => this.getBestRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowRowGapForAngular__update' + this.computeHash([]), () => this.getBestRowRowGapForAngular__update())
        )).then(__v => this.getBestRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getBestRowWrapForAngular__CachedResult: string = undefined;
    public getBestRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowWrapForAngular__CachedResult === undefined) {
            this.getBestRowWrapForAngular__CachedResult = null;
            this.getBestRowWrapForAngular__update();
        }
        return this.getBestRowWrapForAngular__CachedResult;
    }

    public getBestRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getBestRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getBestRowWrapForAngular__update' + this.computeHash([]), () => this.getBestRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowWrapForAngular__update' + this.computeHash([]), () => this.getBestRowWrapForAngular__update())
        )).then(__v => this.getBestRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowWrap(__regObsToDomainObj, __regObsToStateVar);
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

    public hasAlternative(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public alternativeLabel(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getAlternativeTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.alternativeLabel(__regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration"), __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit"), __regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getAlternativeTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAlternativeTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getAlternativeTextWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getAlternativeTextWidthForAngular__CachedResult: string = undefined;
    public getAlternativeTextWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAlternativeTextWidthForAngular__CachedResult === undefined) {
            this.getAlternativeTextWidthForAngular__CachedResult = null;
            this.getAlternativeTextWidthForAngular__update();
        }
        return this.getAlternativeTextWidthForAngular__CachedResult;
    }

    public getAlternativeTextWidthForAngular__update(): void {
        
        Promise.resolve(this.getAlternativeTextWidthForAngular(
            this.createDomainObserverRegisterFunction('getAlternativeTextWidthForAngular__update' + this.computeHash([]), () => this.getAlternativeTextWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAlternativeTextWidthForAngular__update' + this.computeHash([]), () => this.getAlternativeTextWidthForAngular__update())
        )).then(__v => this.getAlternativeTextWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAlternativeTextWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAlternativeTextWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getAlternativeTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getAlternativeTextHeightForAngular__CachedResult: string = undefined;
    public getAlternativeTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAlternativeTextHeightForAngular__CachedResult === undefined) {
            this.getAlternativeTextHeightForAngular__CachedResult = null;
            this.getAlternativeTextHeightForAngular__update();
        }
        return this.getAlternativeTextHeightForAngular__CachedResult;
    }

    public getAlternativeTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getAlternativeTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getAlternativeTextHeightForAngular__update' + this.computeHash([]), () => this.getAlternativeTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAlternativeTextHeightForAngular__update' + this.computeHash([]), () => this.getAlternativeTextHeightForAngular__update())
        )).then(__v => this.getAlternativeTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAlternativeTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAlternativeTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public pickAlternative(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getAlternativeButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Use alternative";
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

    public alternativeButtonLeftClick(event_$: void) {
        if (this.pickAlternative(this.getDuration(), this.getDurationUnit(), this.getPeakStart(), this.getPeakEnd()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.pickAlternative(this.getDuration(), this.getDurationUnit(), this.getPeakStart(), this.getPeakEnd()));
        }
    }

    public getAlternativeRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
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

    public getAlternativeRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getAlternativeRowRowGapForAngular__CachedResult: string = undefined;
    public getAlternativeRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAlternativeRowRowGapForAngular__CachedResult === undefined) {
            this.getAlternativeRowRowGapForAngular__CachedResult = null;
            this.getAlternativeRowRowGapForAngular__update();
        }
        return this.getAlternativeRowRowGapForAngular__CachedResult;
    }

    public getAlternativeRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getAlternativeRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getAlternativeRowRowGapForAngular__update' + this.computeHash([]), () => this.getAlternativeRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAlternativeRowRowGapForAngular__update' + this.computeHash([]), () => this.getAlternativeRowRowGapForAngular__update())
        )).then(__v => this.getAlternativeRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAlternativeRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAlternativeRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getAlternativeRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getAlternativeRowWrapForAngular__CachedResult: string = undefined;
    public getAlternativeRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAlternativeRowWrapForAngular__CachedResult === undefined) {
            this.getAlternativeRowWrapForAngular__CachedResult = null;
            this.getAlternativeRowWrapForAngular__update();
        }
        return this.getAlternativeRowWrapForAngular__CachedResult;
    }

    public getAlternativeRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getAlternativeRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getAlternativeRowWrapForAngular__update' + this.computeHash([]), () => this.getAlternativeRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAlternativeRowWrapForAngular__update' + this.computeHash([]), () => this.getAlternativeRowWrapForAngular__update())
        )).then(__v => this.getAlternativeRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAlternativeRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAlternativeRowWrap(__regObsToDomainObj, __regObsToStateVar);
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

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasAlternative(__regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration"), __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit"), __regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToDomainObj, __regObsToStateVar);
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

    public getSlotsResultRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getSlotsResultRowGapForAngular__CachedResult: string = undefined;
    public getSlotsResultRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotsResultRowGapForAngular__CachedResult === undefined) {
            this.getSlotsResultRowGapForAngular__CachedResult = null;
            this.getSlotsResultRowGapForAngular__update();
        }
        return this.getSlotsResultRowGapForAngular__CachedResult;
    }

    public getSlotsResultRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSlotsResultRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSlotsResultRowGapForAngular__update' + this.computeHash([]), () => this.getSlotsResultRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotsResultRowGapForAngular__update' + this.computeHash([]), () => this.getSlotsResultRowGapForAngular__update())
        )).then(__v => this.getSlotsResultRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotsResultRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotsResultRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotsResultHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSlotsResultHeightForAngular__CachedResult: string = undefined;
    public getSlotsResultHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotsResultHeightForAngular__CachedResult === undefined) {
            this.getSlotsResultHeightForAngular__CachedResult = null;
            this.getSlotsResultHeightForAngular__update();
        }
        return this.getSlotsResultHeightForAngular__CachedResult;
    }

    public getSlotsResultHeightForAngular__update(): void {
        
        Promise.resolve(this.getSlotsResultHeightForAngular(
            this.createDomainObserverRegisterFunction('getSlotsResultHeightForAngular__update' + this.computeHash([]), () => this.getSlotsResultHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotsResultHeightForAngular__update' + this.computeHash([]), () => this.getSlotsResultHeightForAngular__update())
        )).then(__v => this.getSlotsResultHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotsResultHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotsResultHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWindowProblemValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Enter the start and end of the peak window.";
        return val_$;
    }

    private getWindowProblemValueForAngular__CachedResult: string = undefined;
    public getWindowProblemValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWindowProblemValueForAngular__CachedResult === undefined) {
            this.getWindowProblemValueForAngular__CachedResult = null;
            this.getWindowProblemValueForAngular__update();
        }
        return this.getWindowProblemValueForAngular__CachedResult;
    }

    public getWindowProblemValueForAngular__update(): void {
        
        Promise.resolve(this.getWindowProblemValueForAngular(
            this.createDomainObserverRegisterFunction('getWindowProblemValueForAngular__update' + this.computeHash([]), () => this.getWindowProblemValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWindowProblemValueForAngular__update' + this.computeHash([]), () => this.getWindowProblemValueForAngular__update())
        )).then(__v => this.getWindowProblemValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWindowProblemValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWindowProblemValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWindowProblemHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getWindowProblemHeightForAngular__CachedResult: string = undefined;
    public getWindowProblemHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWindowProblemHeightForAngular__CachedResult === undefined) {
            this.getWindowProblemHeightForAngular__CachedResult = null;
            this.getWindowProblemHeightForAngular__update();
        }
        return this.getWindowProblemHeightForAngular__CachedResult;
    }

    public getWindowProblemHeightForAngular__update(): void {
        
        Promise.resolve(this.getWindowProblemHeightForAngular(
            this.createDomainObserverRegisterFunction('getWindowProblemHeightForAngular__update' + this.computeHash([]), () => this.getWindowProblemHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWindowProblemHeightForAngular__update' + this.computeHash([]), () => this.getWindowProblemHeightForAngular__update())
        )).then(__v => this.getWindowProblemHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWindowProblemHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWindowProblemHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isWindow(__regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToDomainObj, __regObsToStateVar);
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

    public getSlotsBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getSlotsBodyRowGapForAngular__CachedResult: string = undefined;
    public getSlotsBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotsBodyRowGapForAngular__CachedResult === undefined) {
            this.getSlotsBodyRowGapForAngular__CachedResult = null;
            this.getSlotsBodyRowGapForAngular__update();
        }
        return this.getSlotsBodyRowGapForAngular__CachedResult;
    }

    public getSlotsBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSlotsBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSlotsBodyRowGapForAngular__update' + this.computeHash([]), () => this.getSlotsBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotsBodyRowGapForAngular__update' + this.computeHash([]), () => this.getSlotsBodyRowGapForAngular__update())
        )).then(__v => this.getSlotsBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotsBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotsBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotsBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSlotsBodyHeightForAngular__CachedResult: string = undefined;
    public getSlotsBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotsBodyHeightForAngular__CachedResult === undefined) {
            this.getSlotsBodyHeightForAngular__CachedResult = null;
            this.getSlotsBodyHeightForAngular__update();
        }
        return this.getSlotsBodyHeightForAngular__CachedResult;
    }

    public getSlotsBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getSlotsBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getSlotsBodyHeightForAngular__update' + this.computeHash([]), () => this.getSlotsBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotsBodyHeightForAngular__update' + this.computeHash([]), () => this.getSlotsBodyHeightForAngular__update())
        )).then(__v => this.getSlotsBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotsBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotsBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initPeakEnd() {
        if (!this._peakEndSetExternally){
            this.setPeakEnd("16:00");
        }
    }

    initPeakStart() {
        if (!this._peakStartSetExternally){
            this.setPeakStart("08:00");
        }
        this.initPeakEnd();
    }

    initPicked() {
        if (!this._pickedSetExternally){
        }
        this.initPeakStart();
    }

    initDurationUnit() {
        if (!this._durationUnitSetExternally){
        }
        this.initPicked();
    }

    initDuration() {
        if (!this._durationSetExternally){
        }
        this.initDurationUnit();
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initDuration();
    }

    public destroy() {
    }
}
SlotSuggestionsTOP["__class"] = "gui.scheduling.SlotSuggestionsTOP";



