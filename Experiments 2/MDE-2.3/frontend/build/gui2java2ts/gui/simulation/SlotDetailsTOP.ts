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
export abstract class SlotDetailsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SlotDetailsTOP.nextId++;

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
            let hash: number = SlotDetailsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.SlotDetails" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.SlotDetails" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _slot: SimMachine;

    _slotSetExternally: boolean;

    public gui_simulation_SlotDetails_slot_RoutingId: number;

    /*private*/ _logOpen: boolean;

    _logOpenSetExternally: boolean;

    public constructor() {
        if (this._slot === undefined) { this._slot = null; }
        this._slotSetExternally = false;
        if (this.gui_simulation_SlotDetails_slot_RoutingId === undefined) { this.gui_simulation_SlotDetails_slot_RoutingId = null; }
        if (this._logOpen === undefined) { this._logOpen = null; }
        this._logOpenSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_slot", "gui.simulation.SlotDetails" + this.uniqueIdentifier);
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

    public isLogOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._logOpen;
    }

    private isLogOpenForAngular__CachedResult: boolean = undefined;
    public isLogOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isLogOpenForAngular__CachedResult === undefined) {
            this.isLogOpenForAngular__CachedResult = null;
            this.isLogOpenForAngular__update();
        }
        return this.isLogOpenForAngular__CachedResult;
    }

    public isLogOpenForAngular__update(): void {
        
        Promise.resolve(this.isLogOpenForAngular(
            this.createDomainObserverRegisterFunction('isLogOpenForAngular__update' + this.computeHash([]), () => this.isLogOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isLogOpenForAngular__update' + this.computeHash([]), () => this.isLogOpenForAngular__update())
        )).then(__v => this.isLogOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isLogOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isLogOpen(__regObsToDomainObj, __regObsToStateVar), "_logOpen");
    }

    public notifyLogOpenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_logOpen", "gui.simulation.SlotDetails" + this.uniqueIdentifier);
        this.isLogOpenForAngular__update();
    }

    public setLogOpen(val: boolean) {
        this._logOpenSetExternally = true;
        this._logOpen = val;
        this.notifyLogOpenObservers();
    }

    setLogOpenInternal(val: boolean) {
        this._logOpen = val;
    }

    public async getSlotKey(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getSlotNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getSlotKey(__regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSlotNameValueForAngular__CachedResult: string = undefined;
    public getSlotNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotNameValueForAngular__CachedResult === undefined) {
            this.getSlotNameValueForAngular__CachedResult = null;
            this.getSlotNameValueForAngular__update();
        }
        return this.getSlotNameValueForAngular__CachedResult;
    }

    public getSlotNameValueForAngular__update(): void {
        
        Promise.resolve(this.getSlotNameValueForAngular(
            this.createDomainObserverRegisterFunction('getSlotNameValueForAngular__update' + this.computeHash([]), () => this.getSlotNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotNameValueForAngular__update' + this.computeHash([]), () => this.getSlotNameValueForAngular__update())
        )).then(__v => this.getSlotNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSlotNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getSlotNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getProcessedText(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getSlotCountValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getProcessedText(__regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSlotCountValueForAngular__CachedResult: string = undefined;
    public getSlotCountValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotCountValueForAngular__CachedResult === undefined) {
            this.getSlotCountValueForAngular__CachedResult = null;
            this.getSlotCountValueForAngular__update();
        }
        return this.getSlotCountValueForAngular__CachedResult;
    }

    public getSlotCountValueForAngular__update(): void {
        
        Promise.resolve(this.getSlotCountValueForAngular(
            this.createDomainObserverRegisterFunction('getSlotCountValueForAngular__update' + this.computeHash([]), () => this.getSlotCountValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotCountValueForAngular__update' + this.computeHash([]), () => this.getSlotCountValueForAngular__update())
        )).then(__v => this.getSlotCountValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSlotCountValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getSlotCountValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateText(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getSlotStateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getStateText(__regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSlotStateValueForAngular__CachedResult: string = undefined;
    public getSlotStateValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotStateValueForAngular__CachedResult === undefined) {
            this.getSlotStateValueForAngular__CachedResult = null;
            this.getSlotStateValueForAngular__update();
        }
        return this.getSlotStateValueForAngular__CachedResult;
    }

    public getSlotStateValueForAngular__update(): void {
        
        Promise.resolve(this.getSlotStateValueForAngular(
            this.createDomainObserverRegisterFunction('getSlotStateValueForAngular__update' + this.computeHash([]), () => this.getSlotStateValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotStateValueForAngular__update' + this.computeHash([]), () => this.getSlotStateValueForAngular__update())
        )).then(__v => this.getSlotStateValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotStateValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotStateValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLogToggleLabel(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public toggleLog(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getLogButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getLogToggleLabel(__regObsToStateVar(this.isLogOpen(__regObsToDomainObj, __regObsToStateVar), "_logOpen"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLogButtonLabelForAngular__CachedResult: string = undefined;
    public getLogButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLogButtonLabelForAngular__CachedResult === undefined) {
            this.getLogButtonLabelForAngular__CachedResult = null;
            this.getLogButtonLabelForAngular__update();
        }
        return this.getLogButtonLabelForAngular__CachedResult;
    }

    public getLogButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getLogButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getLogButtonLabelForAngular__update' + this.computeHash([]), () => this.getLogButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLogButtonLabelForAngular__update' + this.computeHash([]), () => this.getLogButtonLabelForAngular__update())
        )).then(__v => this.getLogButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLogButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLogButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public logButtonLeftClick(event_$: void) {
        if (this.toggleLog() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.toggleLog());
        }
    }

    public getSlotHeadHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSlotHeadHeightForAngular__CachedResult: string = undefined;
    public getSlotHeadHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotHeadHeightForAngular__CachedResult === undefined) {
            this.getSlotHeadHeightForAngular__CachedResult = null;
            this.getSlotHeadHeightForAngular__update();
        }
        return this.getSlotHeadHeightForAngular__CachedResult;
    }

    public getSlotHeadHeightForAngular__update(): void {
        
        Promise.resolve(this.getSlotHeadHeightForAngular(
            this.createDomainObserverRegisterFunction('getSlotHeadHeightForAngular__update' + this.computeHash([]), () => this.getSlotHeadHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotHeadHeightForAngular__update' + this.computeHash([]), () => this.getSlotHeadHeightForAngular__update())
        )).then(__v => this.getSlotHeadHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotHeadHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotHeadHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotHeadWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getSlotHeadWrapForAngular__CachedResult: string = undefined;
    public getSlotHeadWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotHeadWrapForAngular__CachedResult === undefined) {
            this.getSlotHeadWrapForAngular__CachedResult = null;
            this.getSlotHeadWrapForAngular__update();
        }
        return this.getSlotHeadWrapForAngular__CachedResult;
    }

    public getSlotHeadWrapForAngular__update(): void {
        
        Promise.resolve(this.getSlotHeadWrapForAngular(
            this.createDomainObserverRegisterFunction('getSlotHeadWrapForAngular__update' + this.computeHash([]), () => this.getSlotHeadWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotHeadWrapForAngular__update' + this.computeHash([]), () => this.getSlotHeadWrapForAngular__update())
        )).then(__v => this.getSlotHeadWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotHeadWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotHeadWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotHeadVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getSlotHeadVAlignForAngular__CachedResult: string = undefined;
    public getSlotHeadVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotHeadVAlignForAngular__CachedResult === undefined) {
            this.getSlotHeadVAlignForAngular__CachedResult = null;
            this.getSlotHeadVAlignForAngular__update();
        }
        return this.getSlotHeadVAlignForAngular__CachedResult;
    }

    public getSlotHeadVAlignForAngular__update(): void {
        
        Promise.resolve(this.getSlotHeadVAlignForAngular(
            this.createDomainObserverRegisterFunction('getSlotHeadVAlignForAngular__update' + this.computeHash([]), () => this.getSlotHeadVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotHeadVAlignForAngular__update' + this.computeHash([]), () => this.getSlotHeadVAlignForAngular__update())
        )).then(__v => this.getSlotHeadVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotHeadVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotHeadVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotHeadColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getSlotHeadColGapForAngular__CachedResult: string = undefined;
    public getSlotHeadColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotHeadColGapForAngular__CachedResult === undefined) {
            this.getSlotHeadColGapForAngular__CachedResult = null;
            this.getSlotHeadColGapForAngular__update();
        }
        return this.getSlotHeadColGapForAngular__CachedResult;
    }

    public getSlotHeadColGapForAngular__update(): void {
        
        Promise.resolve(this.getSlotHeadColGapForAngular(
            this.createDomainObserverRegisterFunction('getSlotHeadColGapForAngular__update' + this.computeHash([]), () => this.getSlotHeadColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotHeadColGapForAngular__update' + this.computeHash([]), () => this.getSlotHeadColGapForAngular__update())
        )).then(__v => this.getSlotHeadColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotHeadColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotHeadColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public isLogShown(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getLogText(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getLogTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getLogText(__regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLogTextValueForAngular__CachedResult: string = undefined;
    public getLogTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLogTextValueForAngular__CachedResult === undefined) {
            this.getLogTextValueForAngular__CachedResult = null;
            this.getLogTextValueForAngular__update();
        }
        return this.getLogTextValueForAngular__CachedResult;
    }

    public getLogTextValueForAngular__update(): void {
        
        Promise.resolve(this.getLogTextValueForAngular(
            this.createDomainObserverRegisterFunction('getLogTextValueForAngular__update' + this.computeHash([]), () => this.getLogTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLogTextValueForAngular__update' + this.computeHash([]), () => this.getLogTextValueForAngular__update())
        )).then(__v => this.getLogTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLogTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLogTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isLogShown(__regObsToStateVar(this.isLogOpen(__regObsToDomainObj, __regObsToStateVar), "_logOpen"), __regObsToDomainObj, __regObsToStateVar);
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

    public getSlotBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSlotBoxHeightForAngular__CachedResult: string = undefined;
    public getSlotBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotBoxHeightForAngular__CachedResult === undefined) {
            this.getSlotBoxHeightForAngular__CachedResult = null;
            this.getSlotBoxHeightForAngular__update();
        }
        return this.getSlotBoxHeightForAngular__CachedResult;
    }

    public getSlotBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getSlotBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getSlotBoxHeightForAngular__update' + this.computeHash([]), () => this.getSlotBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotBoxHeightForAngular__update' + this.computeHash([]), () => this.getSlotBoxHeightForAngular__update())
        )).then(__v => this.getSlotBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotBoxRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getSlotBoxRowGapForAngular__CachedResult: string = undefined;
    public getSlotBoxRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotBoxRowGapForAngular__CachedResult === undefined) {
            this.getSlotBoxRowGapForAngular__CachedResult = null;
            this.getSlotBoxRowGapForAngular__update();
        }
        return this.getSlotBoxRowGapForAngular__CachedResult;
    }

    public getSlotBoxRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSlotBoxRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSlotBoxRowGapForAngular__update' + this.computeHash([]), () => this.getSlotBoxRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotBoxRowGapForAngular__update' + this.computeHash([]), () => this.getSlotBoxRowGapForAngular__update())
        )).then(__v => this.getSlotBoxRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotBoxRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotBoxRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    initLogOpen() {
        if (!this._logOpenSetExternally){
            this.setLogOpen(false);
        }
    }

    async initSlot() {
        if (!this._slotSetExternally){
            if (this.gui_simulation_SlotDetails_slot_RoutingId != null){
                this.setSlotInternal((await DtpsManager.getSimMachineSure(this.gui_simulation_SlotDetails_slot_RoutingId)));
            }
        }
        this.initLogOpen();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSlot();
    }

    public destroy() {
    }
}
SlotDetailsTOP["__class"] = "gui.simulation.SlotDetailsTOP";



