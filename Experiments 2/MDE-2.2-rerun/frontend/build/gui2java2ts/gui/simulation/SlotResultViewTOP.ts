/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { SimConfig } from 'dtps/SimConfig';
import { SimMachineResult } from 'dtps/SimMachineResult';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SlotResultViewTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SlotResultViewTOP.nextId++;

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
            let hash: number = SlotResultViewTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.SlotResultView" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.SlotResultView" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _result: SimMachineResult;

    _resultSetExternally: boolean;

    public gui_simulation_SlotResultView_result_RoutingId: number;

    /*private*/ _config: SimConfig;

    _configSetExternally: boolean;

    public gui_simulation_SlotResultView_config_RoutingId: number;

    public constructor() {
        if (this._result === undefined) { this._result = null; }
        this._resultSetExternally = false;
        if (this.gui_simulation_SlotResultView_result_RoutingId === undefined) { this.gui_simulation_SlotResultView_result_RoutingId = null; }
        if (this._config === undefined) { this._config = null; }
        this._configSetExternally = false;
        if (this.gui_simulation_SlotResultView_config_RoutingId === undefined) { this.gui_simulation_SlotResultView_config_RoutingId = null; }
    }

    public getResult(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachineResult {
        return this._result;
    }

    private getResultForAngular__CachedResult: SimMachineResult = undefined;
    public getResultForAngular__ChangeDetection(): SimMachineResult {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultForAngular__CachedResult === undefined) {
            this.getResultForAngular__CachedResult = null;
            this.getResultForAngular__update();
        }
        return this.getResultForAngular__CachedResult;
    }

    public getResultForAngular__update(): void {
        
        Promise.resolve(this.getResultForAngular(
            this.createDomainObserverRegisterFunction('getResultForAngular__update' + this.computeHash([]), () => this.getResultForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultForAngular__update' + this.computeHash([]), () => this.getResultForAngular__update())
        )).then(__v => this.getResultForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachineResult {
        return __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result"));
    }

    public notifyResultObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_result", "gui.simulation.SlotResultView" + this.uniqueIdentifier);
        this.getResultForAngular__update();
    }

    public setResult(val: SimMachineResult) {
        this._resultSetExternally = true;
        this._result = val;
        this.notifyResultObservers();
    }

    setResultInternal(val: SimMachineResult) {
        this._result = val;
    }

    public getConfig(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimConfig {
        return this._config;
    }

    private getConfigForAngular__CachedResult: SimConfig = undefined;
    public getConfigForAngular__ChangeDetection(): SimConfig {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfigForAngular__CachedResult === undefined) {
            this.getConfigForAngular__CachedResult = null;
            this.getConfigForAngular__update();
        }
        return this.getConfigForAngular__CachedResult;
    }

    public getConfigForAngular__update(): void {
        
        Promise.resolve(this.getConfigForAngular(
            this.createDomainObserverRegisterFunction('getConfigForAngular__update' + this.computeHash([]), () => this.getConfigForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConfigForAngular__update' + this.computeHash([]), () => this.getConfigForAngular__update())
        )).then(__v => this.getConfigForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConfigForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimConfig {
        return __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config"));
    }

    public notifyConfigObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_config", "gui.simulation.SlotResultView" + this.uniqueIdentifier);
        this.getConfigForAngular__update();
    }

    public setConfig(val: SimConfig) {
        this._configSetExternally = true;
        this._config = val;
        this.notifyConfigObservers();
    }

    setConfigInternal(val: SimConfig) {
        this._config = val;
    }

    public getGemText0Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Processed workpieces";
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

    public processed(val_$_$0: number, val_$_$1: number, val_$_$2: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getProcessedValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null || __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")) == null || __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")) == null){
            return null;
        }
        const val_$: string = this.processed(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getProcessedPackagesCount(), __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")).getRedPackagesCount(), __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")).getBluePackagesCount(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getProcessedValueValueForAngular__CachedResult: string = undefined;
    public getProcessedValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessedValueValueForAngular__CachedResult === undefined) {
            this.getProcessedValueValueForAngular__CachedResult = null;
            this.getProcessedValueValueForAngular__update();
        }
        return this.getProcessedValueValueForAngular__CachedResult;
    }

    public getProcessedValueValueForAngular__update(): void {
        
        Promise.resolve(this.getProcessedValueValueForAngular(
            this.createDomainObserverRegisterFunction('getProcessedValueValueForAngular__update' + this.computeHash([]), () => this.getProcessedValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProcessedValueValueForAngular__update' + this.computeHash([]), () => this.getProcessedValueValueForAngular__update())
        )).then(__v => this.getProcessedValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProcessedValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProcessedValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Errors";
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

    public number(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getErrorsValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.number(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getErrorCount(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getErrorsValueValueForAngular__CachedResult: string = undefined;
    public getErrorsValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorsValueValueForAngular__CachedResult === undefined) {
            this.getErrorsValueValueForAngular__CachedResult = null;
            this.getErrorsValueValueForAngular__update();
        }
        return this.getErrorsValueValueForAngular__CachedResult;
    }

    public getErrorsValueValueForAngular__update(): void {
        
        Promise.resolve(this.getErrorsValueValueForAngular(
            this.createDomainObserverRegisterFunction('getErrorsValueValueForAngular__update' + this.computeHash([]), () => this.getErrorsValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorsValueValueForAngular__update' + this.computeHash([]), () => this.getErrorsValueValueForAngular__update())
        )).then(__v => this.getErrorsValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorsValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorsValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Downtime";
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

    public milliseconds(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDowntimeValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.milliseconds(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getDowntimeMs(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDowntimeValueValueForAngular__CachedResult: string = undefined;
    public getDowntimeValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDowntimeValueValueForAngular__CachedResult === undefined) {
            this.getDowntimeValueValueForAngular__CachedResult = null;
            this.getDowntimeValueValueForAngular__update();
        }
        return this.getDowntimeValueValueForAngular__CachedResult;
    }

    public getDowntimeValueValueForAngular__update(): void {
        
        Promise.resolve(this.getDowntimeValueValueForAngular(
            this.createDomainObserverRegisterFunction('getDowntimeValueValueForAngular__update' + this.computeHash([]), () => this.getDowntimeValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDowntimeValueValueForAngular__update' + this.computeHash([]), () => this.getDowntimeValueValueForAngular__update())
        )).then(__v => this.getDowntimeValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDowntimeValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDowntimeValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText3Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Plant duration";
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

    public getPlantValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.milliseconds(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getSimulatedDurationMs(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getPlantValueValueForAngular__CachedResult: string = undefined;
    public getPlantValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlantValueValueForAngular__CachedResult === undefined) {
            this.getPlantValueValueForAngular__CachedResult = null;
            this.getPlantValueValueForAngular__update();
        }
        return this.getPlantValueValueForAngular__CachedResult;
    }

    public getPlantValueValueForAngular__update(): void {
        
        Promise.resolve(this.getPlantValueValueForAngular(
            this.createDomainObserverRegisterFunction('getPlantValueValueForAngular__update' + this.computeHash([]), () => this.getPlantValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlantValueValueForAngular__update' + this.computeHash([]), () => this.getPlantValueValueForAngular__update())
        )).then(__v => this.getPlantValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlantValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlantValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText4Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Real duration";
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

    public seconds(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getRealValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.seconds(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getDuration(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRealValueValueForAngular__CachedResult: string = undefined;
    public getRealValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealValueValueForAngular__CachedResult === undefined) {
            this.getRealValueValueForAngular__CachedResult = null;
            this.getRealValueValueForAngular__update();
        }
        return this.getRealValueValueForAngular__CachedResult;
    }

    public getRealValueValueForAngular__update(): void {
        
        Promise.resolve(this.getRealValueValueForAngular(
            this.createDomainObserverRegisterFunction('getRealValueValueForAngular__update' + this.computeHash([]), () => this.getRealValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealValueValueForAngular__update' + this.computeHash([]), () => this.getRealValueValueForAngular__update())
        )).then(__v => this.getRealValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText5Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Consumption";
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

    public wattHours(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getConsumptionValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.wattHours(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getConsumption(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getConsumptionValueValueForAngular__CachedResult: string = undefined;
    public getConsumptionValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionValueValueForAngular__CachedResult === undefined) {
            this.getConsumptionValueValueForAngular__CachedResult = null;
            this.getConsumptionValueValueForAngular__update();
        }
        return this.getConsumptionValueValueForAngular__CachedResult;
    }

    public getConsumptionValueValueForAngular__update(): void {
        
        Promise.resolve(this.getConsumptionValueValueForAngular(
            this.createDomainObserverRegisterFunction('getConsumptionValueValueForAngular__update' + this.computeHash([]), () => this.getConsumptionValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConsumptionValueValueForAngular__update' + this.computeHash([]), () => this.getConsumptionValueValueForAngular__update())
        )).then(__v => this.getConsumptionValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConsumptionValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConsumptionValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText6Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Throughput";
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

    public throughput(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getThroughputValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.throughput(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getThroughput(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getThroughputValueValueForAngular__CachedResult: string = undefined;
    public getThroughputValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputValueValueForAngular__CachedResult === undefined) {
            this.getThroughputValueValueForAngular__CachedResult = null;
            this.getThroughputValueValueForAngular__update();
        }
        return this.getThroughputValueValueForAngular__CachedResult;
    }

    public getThroughputValueValueForAngular__update(): void {
        
        Promise.resolve(this.getThroughputValueValueForAngular(
            this.createDomainObserverRegisterFunction('getThroughputValueValueForAngular__update' + this.computeHash([]), () => this.getThroughputValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputValueValueForAngular__update' + this.computeHash([]), () => this.getThroughputValueValueForAngular__update())
        )).then(__v => this.getThroughputValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultGridColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getResultGridColGapForAngular__CachedResult: string = undefined;
    public getResultGridColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultGridColGapForAngular__CachedResult === undefined) {
            this.getResultGridColGapForAngular__CachedResult = null;
            this.getResultGridColGapForAngular__update();
        }
        return this.getResultGridColGapForAngular__CachedResult;
    }

    public getResultGridColGapForAngular__update(): void {
        
        Promise.resolve(this.getResultGridColGapForAngular(
            this.createDomainObserverRegisterFunction('getResultGridColGapForAngular__update' + this.computeHash([]), () => this.getResultGridColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultGridColGapForAngular__update' + this.computeHash([]), () => this.getResultGridColGapForAngular__update())
        )).then(__v => this.getResultGridColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultGridColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultGridColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultGridRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getResultGridRowGapForAngular__CachedResult: string = undefined;
    public getResultGridRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultGridRowGapForAngular__CachedResult === undefined) {
            this.getResultGridRowGapForAngular__CachedResult = null;
            this.getResultGridRowGapForAngular__update();
        }
        return this.getResultGridRowGapForAngular__CachedResult;
    }

    public getResultGridRowGapForAngular__update(): void {
        
        Promise.resolve(this.getResultGridRowGapForAngular(
            this.createDomainObserverRegisterFunction('getResultGridRowGapForAngular__update' + this.computeHash([]), () => this.getResultGridRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultGridRowGapForAngular__update' + this.computeHash([]), () => this.getResultGridRowGapForAngular__update())
        )).then(__v => this.getResultGridRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultGridRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultGridRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getResultBodyHeightForAngular__CachedResult: string = undefined;
    public getResultBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultBodyHeightForAngular__CachedResult === undefined) {
            this.getResultBodyHeightForAngular__CachedResult = null;
            this.getResultBodyHeightForAngular__update();
        }
        return this.getResultBodyHeightForAngular__CachedResult;
    }

    public getResultBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getResultBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getResultBodyHeightForAngular__update' + this.computeHash([]), () => this.getResultBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultBodyHeightForAngular__update' + this.computeHash([]), () => this.getResultBodyHeightForAngular__update())
        )).then(__v => this.getResultBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initConfig() {
        if (!this._configSetExternally){
            if (this.gui_simulation_SlotResultView_config_RoutingId != null){
                this.setConfigInternal((await DtpsManager.getSimConfigSure(this.gui_simulation_SlotResultView_config_RoutingId)));
            } else {
                this.setConfigInternal((await DtpsManager.simConfigBuilder()));
            }
        }
    }

    async initResult() {
        if (!this._resultSetExternally){
            if (this.gui_simulation_SlotResultView_result_RoutingId != null){
                this.setResultInternal((await DtpsManager.getSimMachineResultSure(this.gui_simulation_SlotResultView_result_RoutingId)));
            } else {
                this.setResultInternal((await DtpsManager.simMachineResultBuilder()));
            }
        }
        await this.initConfig();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initResult();
    }

    public destroy() {
    }
}
SlotResultViewTOP["__class"] = "gui.simulation.SlotResultViewTOP";



