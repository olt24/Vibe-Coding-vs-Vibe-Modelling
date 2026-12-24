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

    public getTitle(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getStateLabelValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "State";
        return val_$;
    }

    private getStateLabelValueForAngular__CachedResult: string = undefined;
    public getStateLabelValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateLabelValueForAngular__CachedResult === undefined) {
            this.getStateLabelValueForAngular__CachedResult = null;
            this.getStateLabelValueForAngular__update();
        }
        return this.getStateLabelValueForAngular__CachedResult;
    }

    public getStateLabelValueForAngular__update(): void {
        
        Promise.resolve(this.getStateLabelValueForAngular(
            this.createDomainObserverRegisterFunction('getStateLabelValueForAngular__update' + this.computeHash([]), () => this.getStateLabelValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateLabelValueForAngular__update' + this.computeHash([]), () => this.getStateLabelValueForAngular__update())
        )).then(__v => this.getStateLabelValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateLabelValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateLabelValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateName(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getStateBadge0State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getStateName(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStateBadge0StateForAngular__CachedResult: string = undefined;
    public getStateBadge0StateForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateBadge0StateForAngular__CachedResult === undefined) {
            this.getStateBadge0StateForAngular__CachedResult = null;
            this.getStateBadge0StateForAngular__update();
        }
        return this.getStateBadge0StateForAngular__CachedResult;
    }

    public getStateBadge0StateForAngular__update(): void {
        
        Promise.resolve(this.getStateBadge0StateForAngular(
            this.createDomainObserverRegisterFunction('getStateBadge0StateForAngular__update' + this.computeHash([]), () => this.getStateBadge0StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateBadge0StateForAngular__update' + this.computeHash([]), () => this.getStateBadge0StateForAngular__update())
        )).then(__v => this.getStateBadge0StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateBadge0StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateBadge0State(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getStateRowHeightForAngular__CachedResult: string = undefined;
    public getStateRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateRowHeightForAngular__CachedResult === undefined) {
            this.getStateRowHeightForAngular__CachedResult = null;
            this.getStateRowHeightForAngular__update();
        }
        return this.getStateRowHeightForAngular__CachedResult;
    }

    public getStateRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getStateRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getStateRowHeightForAngular__update' + this.computeHash([]), () => this.getStateRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateRowHeightForAngular__update' + this.computeHash([]), () => this.getStateRowHeightForAngular__update())
        )).then(__v => this.getStateRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateRowHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "space-between";
        return val_$;
    }

    private getStateRowHAlignForAngular__CachedResult: string = undefined;
    public getStateRowHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateRowHAlignForAngular__CachedResult === undefined) {
            this.getStateRowHAlignForAngular__CachedResult = null;
            this.getStateRowHAlignForAngular__update();
        }
        return this.getStateRowHAlignForAngular__CachedResult;
    }

    public getStateRowHAlignForAngular__update(): void {
        
        Promise.resolve(this.getStateRowHAlignForAngular(
            this.createDomainObserverRegisterFunction('getStateRowHAlignForAngular__update' + this.computeHash([]), () => this.getStateRowHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateRowHAlignForAngular__update' + this.computeHash([]), () => this.getStateRowHAlignForAngular__update())
        )).then(__v => this.getStateRowHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateRowHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateRowHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateRowVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getStateRowVAlignForAngular__CachedResult: string = undefined;
    public getStateRowVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateRowVAlignForAngular__CachedResult === undefined) {
            this.getStateRowVAlignForAngular__CachedResult = null;
            this.getStateRowVAlignForAngular__update();
        }
        return this.getStateRowVAlignForAngular__CachedResult;
    }

    public getStateRowVAlignForAngular__update(): void {
        
        Promise.resolve(this.getStateRowVAlignForAngular(
            this.createDomainObserverRegisterFunction('getStateRowVAlignForAngular__update' + this.computeHash([]), () => this.getStateRowVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateRowVAlignForAngular__update' + this.computeHash([]), () => this.getStateRowVAlignForAngular__update())
        )).then(__v => this.getStateRowVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateRowVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateRowVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDetailLabels(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(val_$_$0);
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

    public getDetailValue(val_$_$0: MonitoringMachine, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getDetailValueValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getDetailValue(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), label, __regObsToDomainObj, __regObsToStateVar);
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

    public getDetailRowHAlign(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "space-between";
        return val_$;
    }

    private getDetailRowHAlignForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailRowHAlignForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailRowHAlignForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailRowHAlignForAngular__CachedResult.set([label], null);
            this.getDetailRowHAlignForAngular__update(label);
        }
        return this.getDetailRowHAlignForAngular__CachedResult.get([label]);
    }

    public getDetailRowHAlignForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailRowHAlignForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailRowHAlignForAngular__update' + this.computeHash([label]), () => this.getDetailRowHAlignForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailRowHAlignForAngular__update' + this.computeHash([label]), () => this.getDetailRowHAlignForAngular__update(label))
        )).then(__v => this.getDetailRowHAlignForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getDetailRowHAlignForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailRowHAlign(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailRowColGap(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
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

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getDetailLabels(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar)));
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

    public getDetailRowsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailRowsHeightForAngular__CachedResult: string = undefined;
    public getDetailRowsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailRowsHeightForAngular__CachedResult === undefined) {
            this.getDetailRowsHeightForAngular__CachedResult = null;
            this.getDetailRowsHeightForAngular__update();
        }
        return this.getDetailRowsHeightForAngular__CachedResult;
    }

    public getDetailRowsHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailRowsHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailRowsHeightForAngular__update' + this.computeHash([]), () => this.getDetailRowsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailRowsHeightForAngular__update' + this.computeHash([]), () => this.getDetailRowsHeightForAngular__update())
        )).then(__v => this.getDetailRowsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailRowsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailRowsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailRowsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getDetailRowsRowGapForAngular__CachedResult: string = undefined;
    public getDetailRowsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailRowsRowGapForAngular__CachedResult === undefined) {
            this.getDetailRowsRowGapForAngular__CachedResult = null;
            this.getDetailRowsRowGapForAngular__update();
        }
        return this.getDetailRowsRowGapForAngular__CachedResult;
    }

    public getDetailRowsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailRowsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailRowsRowGapForAngular__update' + this.computeHash([]), () => this.getDetailRowsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailRowsRowGapForAngular__update' + this.computeHash([]), () => this.getDetailRowsRowGapForAngular__update())
        )).then(__v => this.getDetailRowsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailRowsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailRowsRowGap(__regObsToDomainObj, __regObsToStateVar);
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

    public getDetailsBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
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

    public getDetailsCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getTitle(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDetailsCardTitleForAngular__CachedResult: string = undefined;
    public getDetailsCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsCardTitleForAngular__CachedResult === undefined) {
            this.getDetailsCardTitleForAngular__CachedResult = null;
            this.getDetailsCardTitleForAngular__update();
        }
        return this.getDetailsCardTitleForAngular__CachedResult;
    }

    public getDetailsCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getDetailsCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getDetailsCardTitleForAngular__update' + this.computeHash([]), () => this.getDetailsCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsCardTitleForAngular__update' + this.computeHash([]), () => this.getDetailsCardTitleForAngular__update())
        )).then(__v => this.getDetailsCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsCardWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "24rem";
        return val_$;
    }

    private getDetailsCardWidthForAngular__CachedResult: string = undefined;
    public getDetailsCardWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsCardWidthForAngular__CachedResult === undefined) {
            this.getDetailsCardWidthForAngular__CachedResult = null;
            this.getDetailsCardWidthForAngular__update();
        }
        return this.getDetailsCardWidthForAngular__CachedResult;
    }

    public getDetailsCardWidthForAngular__update(): void {
        
        Promise.resolve(this.getDetailsCardWidthForAngular(
            this.createDomainObserverRegisterFunction('getDetailsCardWidthForAngular__update' + this.computeHash([]), () => this.getDetailsCardWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsCardWidthForAngular__update' + this.computeHash([]), () => this.getDetailsCardWidthForAngular__update())
        )).then(__v => this.getDetailsCardWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsCardWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsCardWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getDetailLabels(this.getMachine())));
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
        await this.initIt1Iterable();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initMachine();
    }

    public destroy() {
    }
}
MachineDetailsTOP["__class"] = "gui.common.MachineDetailsTOP";



