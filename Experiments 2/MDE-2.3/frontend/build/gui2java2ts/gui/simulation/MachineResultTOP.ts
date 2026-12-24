/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { SimMachine } from 'dtps/SimMachine';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class MachineResultTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = MachineResultTOP.nextId++;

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
            let hash: number = MachineResultTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.MachineResult" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.MachineResult" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _slot: SimMachine;

    _slotSetExternally: boolean;

    public gui_simulation_MachineResult_slot_RoutingId: number;

    public constructor() {
        if (this._slot === undefined) { this._slot = null; }
        this._slotSetExternally = false;
        if (this.gui_simulation_MachineResult_slot_RoutingId === undefined) { this.gui_simulation_MachineResult_slot_RoutingId = null; }
    }

    public getSlot(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachine {
        return this._slot;
    }

    private getSlotForAngular__CachedResult: SimMachine = undefined;
    public getSlotForAngular__ChangeDetection(): SimMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotForAngular__CachedResult === undefined) {
            this.getSlotForAngular__CachedResult = null;
            this.getSlotForAngular__update();
        }
        return this.getSlotForAngular__CachedResult;
    }

    public getSlotForAngular__update(): void {
        
        Promise.resolve(this.getSlotForAngular(
            this.createDomainObserverRegisterFunction('getSlotForAngular__update' + this.computeHash([]), () => this.getSlotForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotForAngular__update' + this.computeHash([]), () => this.getSlotForAngular__update())
        )).then(__v => this.getSlotForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachine {
        return __regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot"));
    }

    public notifySlotObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_slot", "gui.simulation.MachineResult" + this.uniqueIdentifier);
        this.getSlotForAngular__update();
    }

    public setSlot(val: SimMachine) {
        this._slotSetExternally = true;
        this._slot = val;
        this.notifySlotObservers();
    }

    setSlotInternal(val: SimMachine) {
        this._slot = val;
    }

    public async getSlotKey(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getMachineNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getSlotKey(__regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineNameValueForAngular__CachedResult: string = undefined;
    public getMachineNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineNameValueForAngular__CachedResult === undefined) {
            this.getMachineNameValueForAngular__CachedResult = null;
            this.getMachineNameValueForAngular__update();
        }
        return this.getMachineNameValueForAngular__CachedResult;
    }

    public getMachineNameValueForAngular__update(): void {
        
        Promise.resolve(this.getMachineNameValueForAngular(
            this.createDomainObserverRegisterFunction('getMachineNameValueForAngular__update' + this.computeHash([]), () => this.getMachineNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineNameValueForAngular__update' + this.computeHash([]), () => this.getMachineNameValueForAngular__update())
        )).then(__v => this.getMachineNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async isStarted(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getMachineLabels(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getMachineLabelValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = label;
        return val_$;
    }

    private getMachineLabelValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineLabelValueForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineLabelValueForAngular__CachedResult.get([label]) === undefined) {
            this.getMachineLabelValueForAngular__CachedResult.set([label], null);
            this.getMachineLabelValueForAngular__update(label);
        }
        return this.getMachineLabelValueForAngular__CachedResult.get([label]);
    }

    public getMachineLabelValueForAngular__update(label: string): void {
        
        Promise.resolve(this.getMachineLabelValueForAngular(label,
            this.createDomainObserverRegisterFunction('getMachineLabelValueForAngular__update' + this.computeHash([label]), () => this.getMachineLabelValueForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getMachineLabelValueForAngular__update' + this.computeHash([label]), () => this.getMachineLabelValueForAngular__update(label))
        )).then(__v => this.getMachineLabelValueForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getMachineLabelValueForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineLabelValue(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineValue(val_$_$0: SimMachine, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getMachineValueValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getMachineValue(__regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")), label, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineValueValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineValueValueForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineValueValueForAngular__CachedResult.get([label]) === undefined) {
            this.getMachineValueValueForAngular__CachedResult.set([label], null);
            this.getMachineValueValueForAngular__update(label);
        }
        return this.getMachineValueValueForAngular__CachedResult.get([label]);
    }

    public getMachineValueValueForAngular__update(label: string): void {
        
        Promise.resolve(this.getMachineValueValueForAngular(label,
            this.createDomainObserverRegisterFunction('getMachineValueValueForAngular__update' + this.computeHash([label]), () => this.getMachineValueValueForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getMachineValueValueForAngular__update' + this.computeHash([label]), () => this.getMachineValueValueForAngular__update(label))
        )).then(__v => this.getMachineValueValueForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ async getMachineValueValueForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineValueValue(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineLineHeight(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineLineHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineLineHeightForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineLineHeightForAngular__CachedResult.get([label]) === undefined) {
            this.getMachineLineHeightForAngular__CachedResult.set([label], null);
            this.getMachineLineHeightForAngular__update(label);
        }
        return this.getMachineLineHeightForAngular__CachedResult.get([label]);
    }

    public getMachineLineHeightForAngular__update(label: string): void {
        
        Promise.resolve(this.getMachineLineHeightForAngular(label,
            this.createDomainObserverRegisterFunction('getMachineLineHeightForAngular__update' + this.computeHash([label]), () => this.getMachineLineHeightForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getMachineLineHeightForAngular__update' + this.computeHash([label]), () => this.getMachineLineHeightForAngular__update(label))
        )).then(__v => this.getMachineLineHeightForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getMachineLineHeightForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineLineHeight(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineLineHAlign(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "space-between";
        return val_$;
    }

    private getMachineLineHAlignForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineLineHAlignForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineLineHAlignForAngular__CachedResult.get([label]) === undefined) {
            this.getMachineLineHAlignForAngular__CachedResult.set([label], null);
            this.getMachineLineHAlignForAngular__update(label);
        }
        return this.getMachineLineHAlignForAngular__CachedResult.get([label]);
    }

    public getMachineLineHAlignForAngular__update(label: string): void {
        
        Promise.resolve(this.getMachineLineHAlignForAngular(label,
            this.createDomainObserverRegisterFunction('getMachineLineHAlignForAngular__update' + this.computeHash([label]), () => this.getMachineLineHAlignForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getMachineLineHAlignForAngular__update' + this.computeHash([label]), () => this.getMachineLineHAlignForAngular__update(label))
        )).then(__v => this.getMachineLineHAlignForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getMachineLineHAlignForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineLineHAlign(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineLineColGap(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getMachineLineColGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineLineColGapForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineLineColGapForAngular__CachedResult.get([label]) === undefined) {
            this.getMachineLineColGapForAngular__CachedResult.set([label], null);
            this.getMachineLineColGapForAngular__update(label);
        }
        return this.getMachineLineColGapForAngular__CachedResult.get([label]);
    }

    public getMachineLineColGapForAngular__update(label: string): void {
        
        Promise.resolve(this.getMachineLineColGapForAngular(label,
            this.createDomainObserverRegisterFunction('getMachineLineColGapForAngular__update' + this.computeHash([label]), () => this.getMachineLineColGapForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getMachineLineColGapForAngular__update' + this.computeHash([label]), () => this.getMachineLineColGapForAngular__update(label))
        )).then(__v => this.getMachineLineColGapForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getMachineLineColGapForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineLineColGap(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getMachineLabels(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt1IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt1IterableForAngular__ChangeDetection(): Array<string> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMachineLinesHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineLinesHeightForAngular__CachedResult: string = undefined;
    public getMachineLinesHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineLinesHeightForAngular__CachedResult === undefined) {
            this.getMachineLinesHeightForAngular__CachedResult = null;
            this.getMachineLinesHeightForAngular__update();
        }
        return this.getMachineLinesHeightForAngular__CachedResult;
    }

    public getMachineLinesHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineLinesHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineLinesHeightForAngular__update' + this.computeHash([]), () => this.getMachineLinesHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineLinesHeightForAngular__update' + this.computeHash([]), () => this.getMachineLinesHeightForAngular__update())
        )).then(__v => this.getMachineLinesHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineLinesHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineLinesHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineLinesRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.2rem";
        return val_$;
    }

    private getMachineLinesRowGapForAngular__CachedResult: string = undefined;
    public getMachineLinesRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineLinesRowGapForAngular__CachedResult === undefined) {
            this.getMachineLinesRowGapForAngular__CachedResult = null;
            this.getMachineLinesRowGapForAngular__update();
        }
        return this.getMachineLinesRowGapForAngular__CachedResult;
    }

    public getMachineLinesRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMachineLinesRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMachineLinesRowGapForAngular__update' + this.computeHash([]), () => this.getMachineLinesRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineLinesRowGapForAngular__update' + this.computeHash([]), () => this.getMachineLinesRowGapForAngular__update())
        )).then(__v => this.getMachineLinesRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineLinesRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineLinesRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNotStartedValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "not started";
        return val_$;
    }

    private getNotStartedValueForAngular__CachedResult: string = undefined;
    public getNotStartedValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNotStartedValueForAngular__CachedResult === undefined) {
            this.getNotStartedValueForAngular__CachedResult = null;
            this.getNotStartedValueForAngular__update();
        }
        return this.getNotStartedValueForAngular__CachedResult;
    }

    public getNotStartedValueForAngular__update(): void {
        
        Promise.resolve(this.getNotStartedValueForAngular(
            this.createDomainObserverRegisterFunction('getNotStartedValueForAngular__update' + this.computeHash([]), () => this.getNotStartedValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNotStartedValueForAngular__update' + this.computeHash([]), () => this.getNotStartedValueForAngular__update())
        )).then(__v => this.getNotStartedValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNotStartedValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNotStartedValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isStarted(__regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getGuard0ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard0Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineBoxHeightForAngular__CachedResult: string = undefined;
    public getMachineBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBoxHeightForAngular__CachedResult === undefined) {
            this.getMachineBoxHeightForAngular__CachedResult = null;
            this.getMachineBoxHeightForAngular__update();
        }
        return this.getMachineBoxHeightForAngular__CachedResult;
    }

    public getMachineBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineBoxHeightForAngular__update' + this.computeHash([]), () => this.getMachineBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBoxHeightForAngular__update' + this.computeHash([]), () => this.getMachineBoxHeightForAngular__update())
        )).then(__v => this.getMachineBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineBoxRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.2rem";
        return val_$;
    }

    private getMachineBoxRowGapForAngular__CachedResult: string = undefined;
    public getMachineBoxRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBoxRowGapForAngular__CachedResult === undefined) {
            this.getMachineBoxRowGapForAngular__CachedResult = null;
            this.getMachineBoxRowGapForAngular__update();
        }
        return this.getMachineBoxRowGapForAngular__CachedResult;
    }

    public getMachineBoxRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMachineBoxRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMachineBoxRowGapForAngular__update' + this.computeHash([]), () => this.getMachineBoxRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBoxRowGapForAngular__update' + this.computeHash([]), () => this.getMachineBoxRowGapForAngular__update())
        )).then(__v => this.getMachineBoxRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBoxRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineBoxRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getMachineLabels()));
            for(let index = 0; index < array.length; index++) {
                let label = array[index];
                {
                }
            }
        }
    }

    async initSlot() {
        if (!this._slotSetExternally){
            if (this.gui_simulation_MachineResult_slot_RoutingId != null){
                this.setSlotInternal((await DtpsManager.getSimMachineSure(this.gui_simulation_MachineResult_slot_RoutingId)));
            }
        }
        await this.initIt1Iterable();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSlot();
    }

    public destroy() {
    }
}
MachineResultTOP["__class"] = "gui.simulation.MachineResultTOP";



