/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { MachineState } from 'dtps/MachineState';
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class MachineEntryTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = MachineEntryTOP.nextId++;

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
            let hash: number = MachineEntryTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.monitoring.MachineEntry" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.monitoring.MachineEntry" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _machine: MonitoringMachine;

    _machineSetExternally: boolean;

    public gui_monitoring_MachineEntry_machine_RoutingId: number;

    /*private*/ _asRow: boolean;

    _asRowSetExternally: boolean;

    /*private*/ _detailsOpen: boolean;

    _detailsOpenSetExternally: boolean;

    public constructor() {
        if (this._machine === undefined) { this._machine = null; }
        this._machineSetExternally = false;
        if (this.gui_monitoring_MachineEntry_machine_RoutingId === undefined) { this.gui_monitoring_MachineEntry_machine_RoutingId = null; }
        if (this._asRow === undefined) { this._asRow = null; }
        this._asRowSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
    }

    public getMachine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        return this._machine;
    }

    private getMachineForAngular__CachedResult: MonitoringMachine = undefined;
    public getMachineForAngular__ChangeDetection(): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineForAngular__CachedResult === undefined) {
            this.getMachineForAngular__CachedResult = null;
            this.getMachineForAngular__update();
        }
        return this.getMachineForAngular__CachedResult;
    }

    public getMachineForAngular__update(): void {
        
        Promise.resolve(this.getMachineForAngular(
            this.createDomainObserverRegisterFunction('getMachineForAngular__update' + this.computeHash([]), () => this.getMachineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineForAngular__update' + this.computeHash([]), () => this.getMachineForAngular__update())
        )).then(__v => this.getMachineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        return __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"));
    }

    public notifyMachineObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_machine", "gui.monitoring.MachineEntry" + this.uniqueIdentifier);
        this.getMachineForAngular__update();
    }

    public setMachine(val: MonitoringMachine) {
        this._machineSetExternally = true;
        this._machine = val;
        this.notifyMachineObservers();
    }

    setMachineInternal(val: MonitoringMachine) {
        this._machine = val;
    }

    public isAsRow(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._asRow;
    }

    private isAsRowForAngular__CachedResult: boolean = undefined;
    public isAsRowForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isAsRowForAngular__CachedResult === undefined) {
            this.isAsRowForAngular__CachedResult = null;
            this.isAsRowForAngular__update();
        }
        return this.isAsRowForAngular__CachedResult;
    }

    public isAsRowForAngular__update(): void {
        
        Promise.resolve(this.isAsRowForAngular(
            this.createDomainObserverRegisterFunction('isAsRowForAngular__update' + this.computeHash([]), () => this.isAsRowForAngular__update()),
            this.createStateVarObserverRegisterFunction('isAsRowForAngular__update' + this.computeHash([]), () => this.isAsRowForAngular__update())
        )).then(__v => this.isAsRowForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isAsRowForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isAsRow(__regObsToDomainObj, __regObsToStateVar), "_asRow");
    }

    public notifyAsRowObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_asRow", "gui.monitoring.MachineEntry" + this.uniqueIdentifier);
        this.isAsRowForAngular__update();
    }

    public setAsRow(val: boolean) {
        this._asRowSetExternally = true;
        this._asRow = val;
        this.notifyAsRowObservers();
    }

    setAsRowInternal(val: boolean) {
        this._asRow = val;
    }

    public isDetailsOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._detailsOpen;
    }

    private isDetailsOpenForAngular__CachedResult: boolean = undefined;
    public isDetailsOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isDetailsOpenForAngular__CachedResult === undefined) {
            this.isDetailsOpenForAngular__CachedResult = null;
            this.isDetailsOpenForAngular__update();
        }
        return this.isDetailsOpenForAngular__CachedResult;
    }

    public isDetailsOpenForAngular__update(): void {
        
        Promise.resolve(this.isDetailsOpenForAngular(
            this.createDomainObserverRegisterFunction('isDetailsOpenForAngular__update' + this.computeHash([]), () => this.isDetailsOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isDetailsOpenForAngular__update' + this.computeHash([]), () => this.isDetailsOpenForAngular__update())
        )).then(__v => this.isDetailsOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isDetailsOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isDetailsOpen(__regObsToDomainObj, __regObsToStateVar), "_detailsOpen");
    }

    public notifyDetailsOpenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_detailsOpen", "gui.monitoring.MachineEntry" + this.uniqueIdentifier);
        this.isDetailsOpenForAngular__update();
    }

    public setDetailsOpen(val: boolean) {
        this._detailsOpenSetExternally = true;
        this._detailsOpen = val;
        this.notifyDetailsOpenObservers();
    }

    setDetailsOpenInternal(val: boolean) {
        this._detailsOpen = val;
    }

    public openDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getRowNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null){
            return null;
        }
        const val_$: string = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getDisplayName();
        return val_$;
    }

    private getRowNameValueForAngular__CachedResult: string = undefined;
    public getRowNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowNameValueForAngular__CachedResult === undefined) {
            this.getRowNameValueForAngular__CachedResult = null;
            this.getRowNameValueForAngular__update();
        }
        return this.getRowNameValueForAngular__CachedResult;
    }

    public getRowNameValueForAngular__update(): void {
        
        Promise.resolve(this.getRowNameValueForAngular(
            this.createDomainObserverRegisterFunction('getRowNameValueForAngular__update' + this.computeHash([]), () => this.getRowNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowNameValueForAngular__update' + this.computeHash([]), () => this.getRowNameValueForAngular__update())
        )).then(__v => this.getRowNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRowNameWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRowNameWidthForAngular__CachedResult: string = undefined;
    public getRowNameWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowNameWidthForAngular__CachedResult === undefined) {
            this.getRowNameWidthForAngular__CachedResult = null;
            this.getRowNameWidthForAngular__update();
        }
        return this.getRowNameWidthForAngular__CachedResult;
    }

    public getRowNameWidthForAngular__update(): void {
        
        Promise.resolve(this.getRowNameWidthForAngular(
            this.createDomainObserverRegisterFunction('getRowNameWidthForAngular__update' + this.computeHash([]), () => this.getRowNameWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowNameWidthForAngular__update' + this.computeHash([]), () => this.getRowNameWidthForAngular__update())
        )).then(__v => this.getRowNameWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowNameWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowNameWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRowNameHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRowNameHeightForAngular__CachedResult: string = undefined;
    public getRowNameHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowNameHeightForAngular__CachedResult === undefined) {
            this.getRowNameHeightForAngular__CachedResult = null;
            this.getRowNameHeightForAngular__update();
        }
        return this.getRowNameHeightForAngular__CachedResult;
    }

    public getRowNameHeightForAngular__update(): void {
        
        Promise.resolve(this.getRowNameHeightForAngular(
            this.createDomainObserverRegisterFunction('getRowNameHeightForAngular__update' + this.computeHash([]), () => this.getRowNameHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowNameHeightForAngular__update' + this.computeHash([]), () => this.getRowNameHeightForAngular__update())
        )).then(__v => this.getRowNameHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowNameHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowNameHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRowStateState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null){
            return null;
        }
        const val_$: MachineState = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getState();
        return val_$;
    }

    private getRowStateStateForAngular__CachedResult: MachineState = undefined;
    public getRowStateStateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowStateStateForAngular__CachedResult === undefined) {
            this.getRowStateStateForAngular__CachedResult = null;
            this.getRowStateStateForAngular__update();
        }
        return this.getRowStateStateForAngular__CachedResult;
    }

    public getRowStateStateForAngular__update(): void {
        
        Promise.resolve(this.getRowStateStateForAngular(
            this.createDomainObserverRegisterFunction('getRowStateStateForAngular__update' + this.computeHash([]), () => this.getRowStateStateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowStateStateForAngular__update' + this.computeHash([]), () => this.getRowStateStateForAngular__update())
        )).then(__v => this.getRowStateStateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowStateStateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getRowStateState(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRowContentHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "space-between";
        return val_$;
    }

    private getRowContentHAlignForAngular__CachedResult: string = undefined;
    public getRowContentHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowContentHAlignForAngular__CachedResult === undefined) {
            this.getRowContentHAlignForAngular__CachedResult = null;
            this.getRowContentHAlignForAngular__update();
        }
        return this.getRowContentHAlignForAngular__CachedResult;
    }

    public getRowContentHAlignForAngular__update(): void {
        
        Promise.resolve(this.getRowContentHAlignForAngular(
            this.createDomainObserverRegisterFunction('getRowContentHAlignForAngular__update' + this.computeHash([]), () => this.getRowContentHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowContentHAlignForAngular__update' + this.computeHash([]), () => this.getRowContentHAlignForAngular__update())
        )).then(__v => this.getRowContentHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowContentHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowContentHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRowContentVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getRowContentVAlignForAngular__CachedResult: string = undefined;
    public getRowContentVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowContentVAlignForAngular__CachedResult === undefined) {
            this.getRowContentVAlignForAngular__CachedResult = null;
            this.getRowContentVAlignForAngular__update();
        }
        return this.getRowContentVAlignForAngular__CachedResult;
    }

    public getRowContentVAlignForAngular__update(): void {
        
        Promise.resolve(this.getRowContentVAlignForAngular(
            this.createDomainObserverRegisterFunction('getRowContentVAlignForAngular__update' + this.computeHash([]), () => this.getRowContentVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowContentVAlignForAngular__update' + this.computeHash([]), () => this.getRowContentVAlignForAngular__update())
        )).then(__v => this.getRowContentVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowContentVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowContentVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRowContentColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getRowContentColGapForAngular__CachedResult: string = undefined;
    public getRowContentColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowContentColGapForAngular__CachedResult === undefined) {
            this.getRowContentColGapForAngular__CachedResult = null;
            this.getRowContentColGapForAngular__update();
        }
        return this.getRowContentColGapForAngular__CachedResult;
    }

    public getRowContentColGapForAngular__update(): void {
        
        Promise.resolve(this.getRowContentColGapForAngular(
            this.createDomainObserverRegisterFunction('getRowContentColGapForAngular__update' + this.computeHash([]), () => this.getRowContentColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowContentColGapForAngular__update' + this.computeHash([]), () => this.getRowContentColGapForAngular__update())
        )).then(__v => this.getRowContentColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowContentColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowContentColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRowContentHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRowContentHeightForAngular__CachedResult: string = undefined;
    public getRowContentHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowContentHeightForAngular__CachedResult === undefined) {
            this.getRowContentHeightForAngular__CachedResult = null;
            this.getRowContentHeightForAngular__update();
        }
        return this.getRowContentHeightForAngular__CachedResult;
    }

    public getRowContentHeightForAngular__update(): void {
        
        Promise.resolve(this.getRowContentHeightForAngular(
            this.createDomainObserverRegisterFunction('getRowContentHeightForAngular__update' + this.computeHash([]), () => this.getRowContentHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowContentHeightForAngular__update' + this.computeHash([]), () => this.getRowContentHeightForAngular__update())
        )).then(__v => this.getRowContentHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowContentHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowContentHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRowEntryWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getRowEntryWidthForAngular__CachedResult: string = undefined;
    public getRowEntryWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowEntryWidthForAngular__CachedResult === undefined) {
            this.getRowEntryWidthForAngular__CachedResult = null;
            this.getRowEntryWidthForAngular__update();
        }
        return this.getRowEntryWidthForAngular__CachedResult;
    }

    public getRowEntryWidthForAngular__update(): void {
        
        Promise.resolve(this.getRowEntryWidthForAngular(
            this.createDomainObserverRegisterFunction('getRowEntryWidthForAngular__update' + this.computeHash([]), () => this.getRowEntryWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowEntryWidthForAngular__update' + this.computeHash([]), () => this.getRowEntryWidthForAngular__update())
        )).then(__v => this.getRowEntryWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowEntryWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowEntryWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public rowEntryLeftClick(event_$: void) {
        if (this.openDetails() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails());
        }
    }

    public getCardNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null){
            return null;
        }
        const val_$: string = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getDisplayName();
        return val_$;
    }

    private getCardNameValueForAngular__CachedResult: string = undefined;
    public getCardNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardNameValueForAngular__CachedResult === undefined) {
            this.getCardNameValueForAngular__CachedResult = null;
            this.getCardNameValueForAngular__update();
        }
        return this.getCardNameValueForAngular__CachedResult;
    }

    public getCardNameValueForAngular__update(): void {
        
        Promise.resolve(this.getCardNameValueForAngular(
            this.createDomainObserverRegisterFunction('getCardNameValueForAngular__update' + this.computeHash([]), () => this.getCardNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardNameValueForAngular__update' + this.computeHash([]), () => this.getCardNameValueForAngular__update())
        )).then(__v => this.getCardNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardNameWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getCardNameWidthForAngular__CachedResult: string = undefined;
    public getCardNameWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardNameWidthForAngular__CachedResult === undefined) {
            this.getCardNameWidthForAngular__CachedResult = null;
            this.getCardNameWidthForAngular__update();
        }
        return this.getCardNameWidthForAngular__CachedResult;
    }

    public getCardNameWidthForAngular__update(): void {
        
        Promise.resolve(this.getCardNameWidthForAngular(
            this.createDomainObserverRegisterFunction('getCardNameWidthForAngular__update' + this.computeHash([]), () => this.getCardNameWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardNameWidthForAngular__update' + this.computeHash([]), () => this.getCardNameWidthForAngular__update())
        )).then(__v => this.getCardNameWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardNameWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardNameWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardNameHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getCardNameHeightForAngular__CachedResult: string = undefined;
    public getCardNameHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardNameHeightForAngular__CachedResult === undefined) {
            this.getCardNameHeightForAngular__CachedResult = null;
            this.getCardNameHeightForAngular__update();
        }
        return this.getCardNameHeightForAngular__CachedResult;
    }

    public getCardNameHeightForAngular__update(): void {
        
        Promise.resolve(this.getCardNameHeightForAngular(
            this.createDomainObserverRegisterFunction('getCardNameHeightForAngular__update' + this.computeHash([]), () => this.getCardNameHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardNameHeightForAngular__update' + this.computeHash([]), () => this.getCardNameHeightForAngular__update())
        )).then(__v => this.getCardNameHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardNameHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardNameHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardStateState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null){
            return null;
        }
        const val_$: MachineState = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getState();
        return val_$;
    }

    private getCardStateStateForAngular__CachedResult: MachineState = undefined;
    public getCardStateStateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardStateStateForAngular__CachedResult === undefined) {
            this.getCardStateStateForAngular__CachedResult = null;
            this.getCardStateStateForAngular__update();
        }
        return this.getCardStateStateForAngular__CachedResult;
    }

    public getCardStateStateForAngular__update(): void {
        
        Promise.resolve(this.getCardStateStateForAngular(
            this.createDomainObserverRegisterFunction('getCardStateStateForAngular__update' + this.computeHash([]), () => this.getCardStateStateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardStateStateForAngular__update' + this.computeHash([]), () => this.getCardStateStateForAngular__update())
        )).then(__v => this.getCardStateStateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardStateStateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getCardStateState(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardContentHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getCardContentHAlignForAngular__CachedResult: string = undefined;
    public getCardContentHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardContentHAlignForAngular__CachedResult === undefined) {
            this.getCardContentHAlignForAngular__CachedResult = null;
            this.getCardContentHAlignForAngular__update();
        }
        return this.getCardContentHAlignForAngular__CachedResult;
    }

    public getCardContentHAlignForAngular__update(): void {
        
        Promise.resolve(this.getCardContentHAlignForAngular(
            this.createDomainObserverRegisterFunction('getCardContentHAlignForAngular__update' + this.computeHash([]), () => this.getCardContentHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardContentHAlignForAngular__update' + this.computeHash([]), () => this.getCardContentHAlignForAngular__update())
        )).then(__v => this.getCardContentHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardContentHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardContentHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardContentRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getCardContentRowGapForAngular__CachedResult: string = undefined;
    public getCardContentRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardContentRowGapForAngular__CachedResult === undefined) {
            this.getCardContentRowGapForAngular__CachedResult = null;
            this.getCardContentRowGapForAngular__update();
        }
        return this.getCardContentRowGapForAngular__CachedResult;
    }

    public getCardContentRowGapForAngular__update(): void {
        
        Promise.resolve(this.getCardContentRowGapForAngular(
            this.createDomainObserverRegisterFunction('getCardContentRowGapForAngular__update' + this.computeHash([]), () => this.getCardContentRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardContentRowGapForAngular__update' + this.computeHash([]), () => this.getCardContentRowGapForAngular__update())
        )).then(__v => this.getCardContentRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardContentRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardContentRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardContentHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getCardContentHeightForAngular__CachedResult: string = undefined;
    public getCardContentHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardContentHeightForAngular__CachedResult === undefined) {
            this.getCardContentHeightForAngular__CachedResult = null;
            this.getCardContentHeightForAngular__update();
        }
        return this.getCardContentHeightForAngular__CachedResult;
    }

    public getCardContentHeightForAngular__update(): void {
        
        Promise.resolve(this.getCardContentHeightForAngular(
            this.createDomainObserverRegisterFunction('getCardContentHeightForAngular__update' + this.computeHash([]), () => this.getCardContentHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardContentHeightForAngular__update' + this.computeHash([]), () => this.getCardContentHeightForAngular__update())
        )).then(__v => this.getCardContentHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardContentHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardContentHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardEntryWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getCardEntryWidthForAngular__CachedResult: string = undefined;
    public getCardEntryWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardEntryWidthForAngular__CachedResult === undefined) {
            this.getCardEntryWidthForAngular__CachedResult = null;
            this.getCardEntryWidthForAngular__update();
        }
        return this.getCardEntryWidthForAngular__CachedResult;
    }

    public getCardEntryWidthForAngular__update(): void {
        
        Promise.resolve(this.getCardEntryWidthForAngular(
            this.createDomainObserverRegisterFunction('getCardEntryWidthForAngular__update' + this.computeHash([]), () => this.getCardEntryWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardEntryWidthForAngular__update' + this.computeHash([]), () => this.getCardEntryWidthForAngular__update())
        )).then(__v => this.getCardEntryWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardEntryWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardEntryWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public cardEntryLeftClick(event_$: void) {
        if (this.openDetails() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails());
        }
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.isAsRow(__regObsToDomainObj, __regObsToStateVar), "_asRow");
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

    public getDialogDetailsMachine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"));
        return val_$;
    }

    private getDialogDetailsMachineForAngular__CachedResult: MonitoringMachine = undefined;
    public getDialogDetailsMachineForAngular__ChangeDetection(): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDialogDetailsMachineForAngular__CachedResult === undefined) {
            this.getDialogDetailsMachineForAngular__CachedResult = null;
            this.getDialogDetailsMachineForAngular__update();
        }
        return this.getDialogDetailsMachineForAngular__CachedResult;
    }

    public getDialogDetailsMachineForAngular__update(): void {
        
        Promise.resolve(this.getDialogDetailsMachineForAngular(
            this.createDomainObserverRegisterFunction('getDialogDetailsMachineForAngular__update' + this.computeHash([]), () => this.getDialogDetailsMachineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDialogDetailsMachineForAngular__update' + this.computeHash([]), () => this.getDialogDetailsMachineForAngular__update())
        )).then(__v => this.getDialogDetailsMachineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDialogDetailsMachineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        return __regObsToDomainObj(this.getDialogDetailsMachine(__regObsToDomainObj, __regObsToStateVar));
    }

    public closeDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCloseButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Close";
        return val_$;
    }

    private getCloseButtonLabelForAngular__CachedResult: string = undefined;
    public getCloseButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCloseButtonLabelForAngular__CachedResult === undefined) {
            this.getCloseButtonLabelForAngular__CachedResult = null;
            this.getCloseButtonLabelForAngular__update();
        }
        return this.getCloseButtonLabelForAngular__CachedResult;
    }

    public getCloseButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getCloseButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseButtonLabelForAngular__update())
        )).then(__v => this.getCloseButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCloseButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCloseButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public closeButtonLeftClick(event_$: void) {
        if (this.closeDetails() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.closeDetails());
        }
    }

    public getDialogBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getDialogBodyRowGapForAngular__CachedResult: string = undefined;
    public getDialogBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDialogBodyRowGapForAngular__CachedResult === undefined) {
            this.getDialogBodyRowGapForAngular__CachedResult = null;
            this.getDialogBodyRowGapForAngular__update();
        }
        return this.getDialogBodyRowGapForAngular__CachedResult;
    }

    public getDialogBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDialogBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDialogBodyRowGapForAngular__update' + this.computeHash([]), () => this.getDialogBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDialogBodyRowGapForAngular__update' + this.computeHash([]), () => this.getDialogBodyRowGapForAngular__update())
        )).then(__v => this.getDialogBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDialogBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDialogBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDialogBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDialogBodyHeightForAngular__CachedResult: string = undefined;
    public getDialogBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDialogBodyHeightForAngular__CachedResult === undefined) {
            this.getDialogBodyHeightForAngular__CachedResult = null;
            this.getDialogBodyHeightForAngular__update();
        }
        return this.getDialogBodyHeightForAngular__CachedResult;
    }

    public getDialogBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getDialogBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getDialogBodyHeightForAngular__update' + this.computeHash([]), () => this.getDialogBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDialogBodyHeightForAngular__update' + this.computeHash([]), () => this.getDialogBodyHeightForAngular__update())
        )).then(__v => this.getDialogBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDialogBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDialogBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsDialogIsOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isDetailsOpen(__regObsToDomainObj, __regObsToStateVar), "_detailsOpen");
        return val_$;
    }

    private getDetailsDialogIsOpenForAngular__CachedResult: boolean = undefined;
    public getDetailsDialogIsOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsDialogIsOpenForAngular__CachedResult === undefined) {
            this.getDetailsDialogIsOpenForAngular__CachedResult = null;
            this.getDetailsDialogIsOpenForAngular__update();
        }
        return this.getDetailsDialogIsOpenForAngular__CachedResult;
    }

    public getDetailsDialogIsOpenForAngular__update(): void {
        
        Promise.resolve(this.getDetailsDialogIsOpenForAngular(
            this.createDomainObserverRegisterFunction('getDetailsDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getDetailsDialogIsOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getDetailsDialogIsOpenForAngular__update())
        )).then(__v => this.getDetailsDialogIsOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsDialogIsOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getDetailsDialogIsOpen(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDetailsDialogIsOpen(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setDetailsDialogIsOpen(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertDetailsDialogIsOpen(conv_val_$);
        this.setDetailsOpen(val_$);
    }

    public getEntryHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEntryHeightForAngular__CachedResult: string = undefined;
    public getEntryHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEntryHeightForAngular__CachedResult === undefined) {
            this.getEntryHeightForAngular__CachedResult = null;
            this.getEntryHeightForAngular__update();
        }
        return this.getEntryHeightForAngular__CachedResult;
    }

    public getEntryHeightForAngular__update(): void {
        
        Promise.resolve(this.getEntryHeightForAngular(
            this.createDomainObserverRegisterFunction('getEntryHeightForAngular__update' + this.computeHash([]), () => this.getEntryHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEntryHeightForAngular__update' + this.computeHash([]), () => this.getEntryHeightForAngular__update())
        )).then(__v => this.getEntryHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEntryHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEntryHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
            this.setDetailsOpen(false);
        }
    }

    initAsRow() {
        if (!this._asRowSetExternally){
        }
        this.initDetailsOpen();
    }

    async initMachine() {
        if (!this._machineSetExternally){
            if (this.gui_monitoring_MachineEntry_machine_RoutingId != null){
                this.setMachineInternal((await DtpsManager.getMonitoringMachineSure(this.gui_monitoring_MachineEntry_machine_RoutingId)));
            }
        }
        this.initAsRow();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initMachine();
    }

    public destroy() {
    }
}
MachineEntryTOP["__class"] = "gui.monitoring.MachineEntryTOP";



