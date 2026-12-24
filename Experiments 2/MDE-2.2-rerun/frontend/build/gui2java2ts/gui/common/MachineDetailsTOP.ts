/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { MachineState } from 'dtps/MachineState';
import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';
import { MonitoringHighBay } from 'dtps/MonitoringHighBay';
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';
import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';
import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';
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

    public getGemText0Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "State";
        return val_$;
    }

    private getGemText0ValueForAngular__CachedResult: string = undefined;
    public getGemText0ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText0ValueForAngular__CachedResult === undefined) {
            this.getGemText0ValueForAngular__CachedResult = null;
            this.getGemText0ValueForAngular__update();
        }
        return this.getGemText0ValueForAngular__CachedResult;
    }

    public getGemText0ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText0ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText0ValueForAngular__update' + this.computeHash([]), () => this.getGemText0ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText0ValueForAngular__update' + this.computeHash([]), () => this.getGemText0ValueForAngular__update())
        )).then(__v => this.getGemText0ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText0ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText0Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText0Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getGemText0WidthForAngular__CachedResult: string = undefined;
    public getGemText0WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText0WidthForAngular__CachedResult === undefined) {
            this.getGemText0WidthForAngular__CachedResult = null;
            this.getGemText0WidthForAngular__update();
        }
        return this.getGemText0WidthForAngular__CachedResult;
    }

    public getGemText0WidthForAngular__update(): void {
        
        Promise.resolve(this.getGemText0WidthForAngular(
            this.createDomainObserverRegisterFunction('getGemText0WidthForAngular__update' + this.computeHash([]), () => this.getGemText0WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText0WidthForAngular__update' + this.computeHash([]), () => this.getGemText0WidthForAngular__update())
        )).then(__v => this.getGemText0WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText0WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText0Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText0Height(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getGemText0HeightForAngular__CachedResult: string = undefined;
    public getGemText0HeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText0HeightForAngular__CachedResult === undefined) {
            this.getGemText0HeightForAngular__CachedResult = null;
            this.getGemText0HeightForAngular__update();
        }
        return this.getGemText0HeightForAngular__CachedResult;
    }

    public getGemText0HeightForAngular__update(): void {
        
        Promise.resolve(this.getGemText0HeightForAngular(
            this.createDomainObserverRegisterFunction('getGemText0HeightForAngular__update' + this.computeHash([]), () => this.getGemText0HeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText0HeightForAngular__update' + this.computeHash([]), () => this.getGemText0HeightForAngular__update())
        )).then(__v => this.getGemText0HeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText0HeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText0Height(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsStateState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null){
            return null;
        }
        const val_$: MachineState = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getState();
        return val_$;
    }

    private getDetailsStateStateForAngular__CachedResult: MachineState = undefined;
    public getDetailsStateStateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsStateStateForAngular__CachedResult === undefined) {
            this.getDetailsStateStateForAngular__CachedResult = null;
            this.getDetailsStateStateForAngular__update();
        }
        return this.getDetailsStateStateForAngular__CachedResult;
    }

    public getDetailsStateStateForAngular__update(): void {
        
        Promise.resolve(this.getDetailsStateStateForAngular(
            this.createDomainObserverRegisterFunction('getDetailsStateStateForAngular__update' + this.computeHash([]), () => this.getDetailsStateStateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsStateStateForAngular__update' + this.computeHash([]), () => this.getDetailsStateStateForAngular__update())
        )).then(__v => this.getDetailsStateStateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsStateStateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getDetailsStateState(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getStateRowColGapForAngular__CachedResult: string = undefined;
    public getStateRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateRowColGapForAngular__CachedResult === undefined) {
            this.getStateRowColGapForAngular__CachedResult = null;
            this.getStateRowColGapForAngular__update();
        }
        return this.getStateRowColGapForAngular__CachedResult;
    }

    public getStateRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getStateRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getStateRowColGapForAngular__update' + this.computeHash([]), () => this.getStateRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateRowColGapForAngular__update' + this.computeHash([]), () => this.getStateRowColGapForAngular__update())
        )).then(__v => this.getStateRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateRowColGap(__regObsToDomainObj, __regObsToStateVar);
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

    public getGemText1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Temperature";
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

    public celsius(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getTemperatureValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null){
            return null;
        }
        const val_$: string = this.celsius(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getTemperature(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTemperatureValueValueForAngular__CachedResult: string = undefined;
    public getTemperatureValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTemperatureValueValueForAngular__CachedResult === undefined) {
            this.getTemperatureValueValueForAngular__CachedResult = null;
            this.getTemperatureValueValueForAngular__update();
        }
        return this.getTemperatureValueValueForAngular__CachedResult;
    }

    public getTemperatureValueValueForAngular__update(): void {
        
        Promise.resolve(this.getTemperatureValueValueForAngular(
            this.createDomainObserverRegisterFunction('getTemperatureValueValueForAngular__update' + this.computeHash([]), () => this.getTemperatureValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTemperatureValueValueForAngular__update' + this.computeHash([]), () => this.getTemperatureValueValueForAngular__update())
        )).then(__v => this.getTemperatureValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTemperatureValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTemperatureValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "RPM";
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

    public number(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getRpmValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null){
            return null;
        }
        const val_$: string = this.number(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getRpm(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRpmValueValueForAngular__CachedResult: string = undefined;
    public getRpmValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRpmValueValueForAngular__CachedResult === undefined) {
            this.getRpmValueValueForAngular__CachedResult = null;
            this.getRpmValueValueForAngular__update();
        }
        return this.getRpmValueValueForAngular__CachedResult;
    }

    public getRpmValueValueForAngular__update(): void {
        
        Promise.resolve(this.getRpmValueValueForAngular(
            this.createDomainObserverRegisterFunction('getRpmValueValueForAngular__update' + this.computeHash([]), () => this.getRpmValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRpmValueValueForAngular__update' + this.computeHash([]), () => this.getRpmValueValueForAngular__update())
        )).then(__v => this.getRpmValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRpmValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRpmValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText3Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Last maintenance";
        return val_$;
    }

    private getGemText3ValueForAngular__CachedResult: string = undefined;
    public getGemText3ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText3ValueForAngular__CachedResult === undefined) {
            this.getGemText3ValueForAngular__CachedResult = null;
            this.getGemText3ValueForAngular__update();
        }
        return this.getGemText3ValueForAngular__CachedResult;
    }

    public getGemText3ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText3ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText3ValueForAngular__update' + this.computeHash([]), () => this.getGemText3ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText3ValueForAngular__update' + this.computeHash([]), () => this.getGemText3ValueForAngular__update())
        )).then(__v => this.getGemText3ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText3ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText3Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLastMaintenanceValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null){
            return null;
        }
        const val_$: string = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getLastMaintenance();
        return val_$;
    }

    private getLastMaintenanceValueValueForAngular__CachedResult: string = undefined;
    public getLastMaintenanceValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLastMaintenanceValueValueForAngular__CachedResult === undefined) {
            this.getLastMaintenanceValueValueForAngular__CachedResult = null;
            this.getLastMaintenanceValueValueForAngular__update();
        }
        return this.getLastMaintenanceValueValueForAngular__CachedResult;
    }

    public getLastMaintenanceValueValueForAngular__update(): void {
        
        Promise.resolve(this.getLastMaintenanceValueValueForAngular(
            this.createDomainObserverRegisterFunction('getLastMaintenanceValueValueForAngular__update' + this.computeHash([]), () => this.getLastMaintenanceValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLastMaintenanceValueValueForAngular__update' + this.computeHash([]), () => this.getLastMaintenanceValueValueForAngular__update())
        )).then(__v => this.getLastMaintenanceValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLastMaintenanceValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLastMaintenanceValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText4Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Maintenance due";
        return val_$;
    }

    private getGemText4ValueForAngular__CachedResult: string = undefined;
    public getGemText4ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText4ValueForAngular__CachedResult === undefined) {
            this.getGemText4ValueForAngular__CachedResult = null;
            this.getGemText4ValueForAngular__update();
        }
        return this.getGemText4ValueForAngular__CachedResult;
    }

    public getGemText4ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText4ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([]), () => this.getGemText4ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([]), () => this.getGemText4ValueForAngular__update())
        )).then(__v => this.getGemText4ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText4ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText4Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMaintenanceDueValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null){
            return null;
        }
        const val_$: string = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getMaintenanceDue();
        return val_$;
    }

    private getMaintenanceDueValueValueForAngular__CachedResult: string = undefined;
    public getMaintenanceDueValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMaintenanceDueValueValueForAngular__CachedResult === undefined) {
            this.getMaintenanceDueValueValueForAngular__CachedResult = null;
            this.getMaintenanceDueValueValueForAngular__update();
        }
        return this.getMaintenanceDueValueValueForAngular__CachedResult;
    }

    public getMaintenanceDueValueValueForAngular__update(): void {
        
        Promise.resolve(this.getMaintenanceDueValueValueForAngular(
            this.createDomainObserverRegisterFunction('getMaintenanceDueValueValueForAngular__update' + this.computeHash([]), () => this.getMaintenanceDueValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMaintenanceDueValueValueForAngular__update' + this.computeHash([]), () => this.getMaintenanceDueValueValueForAngular__update())
        )).then(__v => this.getMaintenanceDueValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMaintenanceDueValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMaintenanceDueValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCommonGridColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getCommonGridColGapForAngular__CachedResult: string = undefined;
    public getCommonGridColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCommonGridColGapForAngular__CachedResult === undefined) {
            this.getCommonGridColGapForAngular__CachedResult = null;
            this.getCommonGridColGapForAngular__update();
        }
        return this.getCommonGridColGapForAngular__CachedResult;
    }

    public getCommonGridColGapForAngular__update(): void {
        
        Promise.resolve(this.getCommonGridColGapForAngular(
            this.createDomainObserverRegisterFunction('getCommonGridColGapForAngular__update' + this.computeHash([]), () => this.getCommonGridColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCommonGridColGapForAngular__update' + this.computeHash([]), () => this.getCommonGridColGapForAngular__update())
        )).then(__v => this.getCommonGridColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCommonGridColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCommonGridColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCommonGridRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getCommonGridRowGapForAngular__CachedResult: string = undefined;
    public getCommonGridRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCommonGridRowGapForAngular__CachedResult === undefined) {
            this.getCommonGridRowGapForAngular__CachedResult = null;
            this.getCommonGridRowGapForAngular__update();
        }
        return this.getCommonGridRowGapForAngular__CachedResult;
    }

    public getCommonGridRowGapForAngular__update(): void {
        
        Promise.resolve(this.getCommonGridRowGapForAngular(
            this.createDomainObserverRegisterFunction('getCommonGridRowGapForAngular__update' + this.computeHash([]), () => this.getCommonGridRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCommonGridRowGapForAngular__update' + this.computeHash([]), () => this.getCommonGridRowGapForAngular__update())
        )).then(__v => this.getCommonGridRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCommonGridRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCommonGridRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public isSortingLine(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public asSortingLine(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringSortingLine {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getSortingLineDetailsSortingLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringSortingLine {
        if (false){
            return null;
        }
        const val_$: MonitoringSortingLine = __regObsToDomainObj(this.asSortingLine(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar));
        return val_$;
    }

    private getSortingLineDetailsSortingLineForAngular__CachedResult: MonitoringSortingLine = undefined;
    public getSortingLineDetailsSortingLineForAngular__ChangeDetection(): MonitoringSortingLine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineDetailsSortingLineForAngular__CachedResult === undefined) {
            this.getSortingLineDetailsSortingLineForAngular__CachedResult = null;
            this.getSortingLineDetailsSortingLineForAngular__update();
        }
        return this.getSortingLineDetailsSortingLineForAngular__CachedResult;
    }

    public getSortingLineDetailsSortingLineForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineDetailsSortingLineForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineDetailsSortingLineForAngular__update' + this.computeHash([]), () => this.getSortingLineDetailsSortingLineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineDetailsSortingLineForAngular__update' + this.computeHash([]), () => this.getSortingLineDetailsSortingLineForAngular__update())
        )).then(__v => this.getSortingLineDetailsSortingLineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineDetailsSortingLineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringSortingLine {
        return __regObsToDomainObj(this.getSortingLineDetailsSortingLine(__regObsToDomainObj, __regObsToStateVar));
    }

    public getGuard5Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isSortingLine(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard5ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard5ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard5ConditionForAngular__CachedResult === undefined) {
            this.getGuard5ConditionForAngular__CachedResult = null;
            this.getGuard5ConditionForAngular__update();
        }
        return this.getGuard5ConditionForAngular__CachedResult;
    }

    public getGuard5ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard5ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard5ConditionForAngular__update' + this.computeHash([]), () => this.getGuard5ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard5ConditionForAngular__update' + this.computeHash([]), () => this.getGuard5ConditionForAngular__update())
        )).then(__v => this.getGuard5ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard5ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard5Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public isVacuumGripper(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public asVacuumGripper(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringVacuumGripper {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getGripperDetailsGripper(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringVacuumGripper {
        if (false){
            return null;
        }
        const val_$: MonitoringVacuumGripper = __regObsToDomainObj(this.asVacuumGripper(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar));
        return val_$;
    }

    private getGripperDetailsGripperForAngular__CachedResult: MonitoringVacuumGripper = undefined;
    public getGripperDetailsGripperForAngular__ChangeDetection(): MonitoringVacuumGripper {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperDetailsGripperForAngular__CachedResult === undefined) {
            this.getGripperDetailsGripperForAngular__CachedResult = null;
            this.getGripperDetailsGripperForAngular__update();
        }
        return this.getGripperDetailsGripperForAngular__CachedResult;
    }

    public getGripperDetailsGripperForAngular__update(): void {
        
        Promise.resolve(this.getGripperDetailsGripperForAngular(
            this.createDomainObserverRegisterFunction('getGripperDetailsGripperForAngular__update' + this.computeHash([]), () => this.getGripperDetailsGripperForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperDetailsGripperForAngular__update' + this.computeHash([]), () => this.getGripperDetailsGripperForAngular__update())
        )).then(__v => this.getGripperDetailsGripperForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperDetailsGripperForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringVacuumGripper {
        return __regObsToDomainObj(this.getGripperDetailsGripper(__regObsToDomainObj, __regObsToStateVar));
    }

    public getGuard6Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isVacuumGripper(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard6ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard6ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard6ConditionForAngular__CachedResult === undefined) {
            this.getGuard6ConditionForAngular__CachedResult = null;
            this.getGuard6ConditionForAngular__update();
        }
        return this.getGuard6ConditionForAngular__CachedResult;
    }

    public getGuard6ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard6ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard6ConditionForAngular__update' + this.computeHash([]), () => this.getGuard6ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard6ConditionForAngular__update' + this.computeHash([]), () => this.getGuard6ConditionForAngular__update())
        )).then(__v => this.getGuard6ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard6ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard6Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public isConveyorBelt(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public asConveyorBelt(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringConveyorBelt {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getBeltDetailsBelt(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringConveyorBelt {
        if (false){
            return null;
        }
        const val_$: MonitoringConveyorBelt = __regObsToDomainObj(this.asConveyorBelt(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar));
        return val_$;
    }

    private getBeltDetailsBeltForAngular__CachedResult: MonitoringConveyorBelt = undefined;
    public getBeltDetailsBeltForAngular__ChangeDetection(): MonitoringConveyorBelt {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltDetailsBeltForAngular__CachedResult === undefined) {
            this.getBeltDetailsBeltForAngular__CachedResult = null;
            this.getBeltDetailsBeltForAngular__update();
        }
        return this.getBeltDetailsBeltForAngular__CachedResult;
    }

    public getBeltDetailsBeltForAngular__update(): void {
        
        Promise.resolve(this.getBeltDetailsBeltForAngular(
            this.createDomainObserverRegisterFunction('getBeltDetailsBeltForAngular__update' + this.computeHash([]), () => this.getBeltDetailsBeltForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltDetailsBeltForAngular__update' + this.computeHash([]), () => this.getBeltDetailsBeltForAngular__update())
        )).then(__v => this.getBeltDetailsBeltForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltDetailsBeltForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringConveyorBelt {
        return __regObsToDomainObj(this.getBeltDetailsBelt(__regObsToDomainObj, __regObsToStateVar));
    }

    public getGuard7Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isConveyorBelt(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar);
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

    public isMultiProcessing(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public asMultiProcessing(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMultiProcessing {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getStationDetailsStation(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMultiProcessing {
        if (false){
            return null;
        }
        const val_$: MonitoringMultiProcessing = __regObsToDomainObj(this.asMultiProcessing(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar));
        return val_$;
    }

    private getStationDetailsStationForAngular__CachedResult: MonitoringMultiProcessing = undefined;
    public getStationDetailsStationForAngular__ChangeDetection(): MonitoringMultiProcessing {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStationDetailsStationForAngular__CachedResult === undefined) {
            this.getStationDetailsStationForAngular__CachedResult = null;
            this.getStationDetailsStationForAngular__update();
        }
        return this.getStationDetailsStationForAngular__CachedResult;
    }

    public getStationDetailsStationForAngular__update(): void {
        
        Promise.resolve(this.getStationDetailsStationForAngular(
            this.createDomainObserverRegisterFunction('getStationDetailsStationForAngular__update' + this.computeHash([]), () => this.getStationDetailsStationForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStationDetailsStationForAngular__update' + this.computeHash([]), () => this.getStationDetailsStationForAngular__update())
        )).then(__v => this.getStationDetailsStationForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStationDetailsStationForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMultiProcessing {
        return __regObsToDomainObj(this.getStationDetailsStation(__regObsToDomainObj, __regObsToStateVar));
    }

    public getGuard8Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isMultiProcessing(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar);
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

    public isHighBay(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public asHighBay(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringHighBay {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getHighBayDetailsHighBay(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringHighBay {
        if (false){
            return null;
        }
        const val_$: MonitoringHighBay = __regObsToDomainObj(this.asHighBay(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar));
        return val_$;
    }

    private getHighBayDetailsHighBayForAngular__CachedResult: MonitoringHighBay = undefined;
    public getHighBayDetailsHighBayForAngular__ChangeDetection(): MonitoringHighBay {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayDetailsHighBayForAngular__CachedResult === undefined) {
            this.getHighBayDetailsHighBayForAngular__CachedResult = null;
            this.getHighBayDetailsHighBayForAngular__update();
        }
        return this.getHighBayDetailsHighBayForAngular__CachedResult;
    }

    public getHighBayDetailsHighBayForAngular__update(): void {
        
        Promise.resolve(this.getHighBayDetailsHighBayForAngular(
            this.createDomainObserverRegisterFunction('getHighBayDetailsHighBayForAngular__update' + this.computeHash([]), () => this.getHighBayDetailsHighBayForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayDetailsHighBayForAngular__update' + this.computeHash([]), () => this.getHighBayDetailsHighBayForAngular__update())
        )).then(__v => this.getHighBayDetailsHighBayForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayDetailsHighBayForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringHighBay {
        return __regObsToDomainObj(this.getHighBayDetailsHighBay(__regObsToDomainObj, __regObsToStateVar));
    }

    public getGuard9Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isHighBay(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard9ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard9ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard9ConditionForAngular__CachedResult === undefined) {
            this.getGuard9ConditionForAngular__CachedResult = null;
            this.getGuard9ConditionForAngular__update();
        }
        return this.getGuard9ConditionForAngular__CachedResult;
    }

    public getGuard9ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard9ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard9ConditionForAngular__update' + this.computeHash([]), () => this.getGuard9ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard9ConditionForAngular__update' + this.computeHash([]), () => this.getGuard9ConditionForAngular__update())
        )).then(__v => this.getGuard9ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard9ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard9Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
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

    public getDetailsCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null){
            return null;
        }
        const val_$: string = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getDisplayName();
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

    async initMachine() {
        if (!this._machineSetExternally){
            if (this.gui_common_MachineDetails_machine_RoutingId != null){
                this.setMachineInternal((await DtpsManager.getMonitoringMachineSure(this.gui_common_MachineDetails_machine_RoutingId)));
            }
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initMachine();
    }

    public destroy() {
    }
}
MachineDetailsTOP["__class"] = "gui.common.MachineDetailsTOP";



