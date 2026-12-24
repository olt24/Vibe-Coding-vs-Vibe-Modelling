/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class MachineDetailsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = MachineDetailsTOP.nextId++;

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
            let hash: number = MachineDetailsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.common.MachineDetails" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.common.MachineDetails" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _machine: MonitoringMachine;

    _machineSetExternally: boolean;

    public gui_common_MachineDetails_machine_RoutingId: number;

    public constructor() {
        if (this._machine === undefined) { this._machine = null; }
        this._machineSetExternally = false;
        if (this.gui_common_MachineDetails_machine_RoutingId === undefined) { this.gui_common_MachineDetails_machine_RoutingId = null; }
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
        
        ComponentObserverManager.callStateVariableObserver("_machine", "gui.common.MachineDetails" + this.uniqueIdentifier);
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

    public getDetailsNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null){
            return null;
        }
        const val_$: string = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getDisplayName();
        return val_$;
    }

    private getDetailsNameValueForAngular__CachedResult: string = undefined;
    public getDetailsNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsNameValueForAngular__CachedResult === undefined) {
            this.getDetailsNameValueForAngular__CachedResult = null;
            this.getDetailsNameValueForAngular__update();
        }
        return this.getDetailsNameValueForAngular__CachedResult;
    }

    public getDetailsNameValueForAngular__update(): void {
        
        Promise.resolve(this.getDetailsNameValueForAngular(
            this.createDomainObserverRegisterFunction('getDetailsNameValueForAngular__update' + this.computeHash([]), () => this.getDetailsNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsNameValueForAngular__update' + this.computeHash([]), () => this.getDetailsNameValueForAngular__update())
        )).then(__v => this.getDetailsNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsNameSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.5rem";
        return val_$;
    }

    private getDetailsNameSizeForAngular__CachedResult: string = undefined;
    public getDetailsNameSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsNameSizeForAngular__CachedResult === undefined) {
            this.getDetailsNameSizeForAngular__CachedResult = null;
            this.getDetailsNameSizeForAngular__update();
        }
        return this.getDetailsNameSizeForAngular__CachedResult;
    }

    public getDetailsNameSizeForAngular__update(): void {
        
        Promise.resolve(this.getDetailsNameSizeForAngular(
            this.createDomainObserverRegisterFunction('getDetailsNameSizeForAngular__update' + this.computeHash([]), () => this.getDetailsNameSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsNameSizeForAngular__update' + this.computeHash([]), () => this.getDetailsNameSizeForAngular__update())
        )).then(__v => this.getDetailsNameSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsNameSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsNameSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsNameWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getDetailsNameWeightForAngular__CachedResult: string = undefined;
    public getDetailsNameWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsNameWeightForAngular__CachedResult === undefined) {
            this.getDetailsNameWeightForAngular__CachedResult = null;
            this.getDetailsNameWeightForAngular__update();
        }
        return this.getDetailsNameWeightForAngular__CachedResult;
    }

    public getDetailsNameWeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsNameWeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsNameWeightForAngular__update' + this.computeHash([]), () => this.getDetailsNameWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsNameWeightForAngular__update' + this.computeHash([]), () => this.getDetailsNameWeightForAngular__update())
        )).then(__v => this.getDetailsNameWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsNameWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsNameWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsNameHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDetailsNameHeightForAngular__CachedResult: string = undefined;
    public getDetailsNameHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsNameHeightForAngular__CachedResult === undefined) {
            this.getDetailsNameHeightForAngular__CachedResult = null;
            this.getDetailsNameHeightForAngular__update();
        }
        return this.getDetailsNameHeightForAngular__CachedResult;
    }

    public getDetailsNameHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsNameHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsNameHeightForAngular__update' + this.computeHash([]), () => this.getDetailsNameHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsNameHeightForAngular__update' + this.computeHash([]), () => this.getDetailsNameHeightForAngular__update())
        )).then(__v => this.getDetailsNameHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsNameHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsNameHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsStateMachine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"));
        return val_$;
    }

    private getDetailsStateMachineForAngular__CachedResult: MonitoringMachine = undefined;
    public getDetailsStateMachineForAngular__ChangeDetection(): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsStateMachineForAngular__CachedResult === undefined) {
            this.getDetailsStateMachineForAngular__CachedResult = null;
            this.getDetailsStateMachineForAngular__update();
        }
        return this.getDetailsStateMachineForAngular__CachedResult;
    }

    public getDetailsStateMachineForAngular__update(): void {
        
        Promise.resolve(this.getDetailsStateMachineForAngular(
            this.createDomainObserverRegisterFunction('getDetailsStateMachineForAngular__update' + this.computeHash([]), () => this.getDetailsStateMachineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsStateMachineForAngular__update' + this.computeHash([]), () => this.getDetailsStateMachineForAngular__update())
        )).then(__v => this.getDetailsStateMachineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsStateMachineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        return __regObsToDomainObj(this.getDetailsStateMachine(__regObsToDomainObj, __regObsToStateVar));
    }

    public async getDetailLabels(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getDetailLabelValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = label;
        return val_$;
    }

    private getDetailLabelValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailLabelValueForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailLabelValueForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailLabelValueForAngular__CachedResult.set([label], null);
            this.getDetailLabelValueForAngular__update(label);
        }
        return this.getDetailLabelValueForAngular__CachedResult.get([label]);
    }

    public getDetailLabelValueForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailLabelValueForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailLabelValueForAngular__update' + this.computeHash([label]), () => this.getDetailLabelValueForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailLabelValueForAngular__update' + this.computeHash([label]), () => this.getDetailLabelValueForAngular__update(label))
        )).then(__v => this.getDetailLabelValueForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getDetailLabelValueForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailLabelValue(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailLabelWidth(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "34ch";
        return val_$;
    }

    private getDetailLabelWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailLabelWidthForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailLabelWidthForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailLabelWidthForAngular__CachedResult.set([label], null);
            this.getDetailLabelWidthForAngular__update(label);
        }
        return this.getDetailLabelWidthForAngular__CachedResult.get([label]);
    }

    public getDetailLabelWidthForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailLabelWidthForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailLabelWidthForAngular__update' + this.computeHash([label]), () => this.getDetailLabelWidthForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailLabelWidthForAngular__update' + this.computeHash([label]), () => this.getDetailLabelWidthForAngular__update(label))
        )).then(__v => this.getDetailLabelWidthForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getDetailLabelWidthForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailLabelWidth(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailLabelHeight(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDetailLabelHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailLabelHeightForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailLabelHeightForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailLabelHeightForAngular__CachedResult.set([label], null);
            this.getDetailLabelHeightForAngular__update(label);
        }
        return this.getDetailLabelHeightForAngular__CachedResult.get([label]);
    }

    public getDetailLabelHeightForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailLabelHeightForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailLabelHeightForAngular__update' + this.computeHash([label]), () => this.getDetailLabelHeightForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailLabelHeightForAngular__update' + this.computeHash([label]), () => this.getDetailLabelHeightForAngular__update(label))
        )).then(__v => this.getDetailLabelHeightForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getDetailLabelHeightForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailLabelHeight(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailText(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDetailValueValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getDetailText(label, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDetailValueValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailValueValueForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailValueValueForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailValueValueForAngular__CachedResult.set([label], null);
            this.getDetailValueValueForAngular__update(label);
        }
        return this.getDetailValueValueForAngular__CachedResult.get([label]);
    }

    public getDetailValueValueForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailValueValueForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailValueValueForAngular__update' + this.computeHash([label]), () => this.getDetailValueValueForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailValueValueForAngular__update' + this.computeHash([label]), () => this.getDetailValueValueForAngular__update(label))
        )).then(__v => this.getDetailValueValueForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getDetailValueValueForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailValueValue(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailValueHeight(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDetailValueHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailValueHeightForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailValueHeightForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailValueHeightForAngular__CachedResult.set([label], null);
            this.getDetailValueHeightForAngular__update(label);
        }
        return this.getDetailValueHeightForAngular__CachedResult.get([label]);
    }

    public getDetailValueHeightForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailValueHeightForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailValueHeightForAngular__update' + this.computeHash([label]), () => this.getDetailValueHeightForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailValueHeightForAngular__update' + this.computeHash([label]), () => this.getDetailValueHeightForAngular__update(label))
        )).then(__v => this.getDetailValueHeightForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getDetailValueHeightForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailValueHeight(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailRowColGap(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getDetailRowColGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailRowColGapForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailRowColGapForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailRowColGapForAngular__CachedResult.set([label], null);
            this.getDetailRowColGapForAngular__update(label);
        }
        return this.getDetailRowColGapForAngular__CachedResult.get([label]);
    }

    public getDetailRowColGapForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailRowColGapForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailRowColGapForAngular__update' + this.computeHash([label]), () => this.getDetailRowColGapForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailRowColGapForAngular__update' + this.computeHash([label]), () => this.getDetailRowColGapForAngular__update(label))
        )).then(__v => this.getDetailRowColGapForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getDetailRowColGapForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailRowColGap(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailRowHeight(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailRowHeightForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailRowHeightForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailRowHeightForAngular__CachedResult.set([label], null);
            this.getDetailRowHeightForAngular__update(label);
        }
        return this.getDetailRowHeightForAngular__CachedResult.get([label]);
    }

    public getDetailRowHeightForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailRowHeightForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailRowHeightForAngular__update' + this.computeHash([label]), () => this.getDetailRowHeightForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailRowHeightForAngular__update' + this.computeHash([label]), () => this.getDetailRowHeightForAngular__update(label))
        )).then(__v => this.getDetailRowHeightForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getDetailRowHeightForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailRowHeight(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt0Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getDetailLabels(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt0IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt0IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt0IterableForAngular__CachedResult === undefined) {
            this.getIt0IterableForAngular__CachedResult = null;
            this.getIt0IterableForAngular__update();
        }
        return this.getIt0IterableForAngular__CachedResult;
    }

    public getIt0IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt0IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt0IterableForAngular__update' + this.computeHash([]), () => this.getIt0IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt0IterableForAngular__update' + this.computeHash([]), () => this.getIt0IterableForAngular__update())
        )).then(__v => this.getIt0IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt0IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt0Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDetailsListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getDetailsListRowGapForAngular__CachedResult: string = undefined;
    public getDetailsListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsListRowGapForAngular__CachedResult === undefined) {
            this.getDetailsListRowGapForAngular__CachedResult = null;
            this.getDetailsListRowGapForAngular__update();
        }
        return this.getDetailsListRowGapForAngular__CachedResult;
    }

    public getDetailsListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailsListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailsListRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsListRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsListRowGapForAngular__update())
        )).then(__v => this.getDetailsListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailsListHeightForAngular__CachedResult: string = undefined;
    public getDetailsListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsListHeightForAngular__CachedResult === undefined) {
            this.getDetailsListHeightForAngular__CachedResult = null;
            this.getDetailsListHeightForAngular__update();
        }
        return this.getDetailsListHeightForAngular__CachedResult;
    }

    public getDetailsListHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsListHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsListHeightForAngular__update' + this.computeHash([]), () => this.getDetailsListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsListHeightForAngular__update' + this.computeHash([]), () => this.getDetailsListHeightForAngular__update())
        )).then(__v => this.getDetailsListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getDetailsBodyRowGapForAngular__CachedResult: string = undefined;
    public getDetailsBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsBodyRowGapForAngular__CachedResult === undefined) {
            this.getDetailsBodyRowGapForAngular__CachedResult = null;
            this.getDetailsBodyRowGapForAngular__update();
        }
        return this.getDetailsBodyRowGapForAngular__CachedResult;
    }

    public getDetailsBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailsBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailsBodyRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsBodyRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsBodyRowGapForAngular__update())
        )).then(__v => this.getDetailsBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailsBodyHeightForAngular__CachedResult: string = undefined;
    public getDetailsBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsBodyHeightForAngular__CachedResult === undefined) {
            this.getDetailsBodyHeightForAngular__CachedResult = null;
            this.getDetailsBodyHeightForAngular__update();
        }
        return this.getDetailsBodyHeightForAngular__CachedResult;
    }

    public getDetailsBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsBodyHeightForAngular__update' + this.computeHash([]), () => this.getDetailsBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsBodyHeightForAngular__update' + this.computeHash([]), () => this.getDetailsBodyHeightForAngular__update())
        )).then(__v => this.getDetailsBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt0Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getDetailLabels()));
            for(let index = 0; index < array.length; index++) {
                let label = array[index];
                {
                }
            }
        }
    }

    async initMachine() {
        if (!this._machineSetExternally){
            if (this.gui_common_MachineDetails_machine_RoutingId != null){
                this.setMachineInternal((await DtpsManager.getMonitoringMachineSure(this.gui_common_MachineDetails_machine_RoutingId)));
            }
        }
        await this.initIt0Iterable();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initMachine();
    }

    public destroy() {
    }
}
MachineDetailsTOP["__class"] = "gui.common.MachineDetailsTOP";



