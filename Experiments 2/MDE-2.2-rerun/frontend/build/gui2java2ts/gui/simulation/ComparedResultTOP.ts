/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { SimMachineResult } from 'dtps/SimMachineResult';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class ComparedResultTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ComparedResultTOP.nextId++;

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
            let hash: number = ComparedResultTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.ComparedResult" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.ComparedResult" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _result: SimMachineResult;

    _resultSetExternally: boolean;

    public gui_simulation_ComparedResult_result_RoutingId: number;

    public constructor() {
        if (this._result === undefined) { this._result = null; }
        this._resultSetExternally = false;
        if (this.gui_simulation_ComparedResult_result_RoutingId === undefined) { this.gui_simulation_ComparedResult_result_RoutingId = null; }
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
        
        ComponentObserverManager.callStateVariableObserver("_result", "gui.simulation.ComparedResult" + this.uniqueIdentifier);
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

    public number(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getProcessedCountValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.number(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getProcessedPackagesCount(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getProcessedCountValueForAngular__CachedResult: string = undefined;
    public getProcessedCountValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessedCountValueForAngular__CachedResult === undefined) {
            this.getProcessedCountValueForAngular__CachedResult = null;
            this.getProcessedCountValueForAngular__update();
        }
        return this.getProcessedCountValueForAngular__CachedResult;
    }

    public getProcessedCountValueForAngular__update(): void {
        
        Promise.resolve(this.getProcessedCountValueForAngular(
            this.createDomainObserverRegisterFunction('getProcessedCountValueForAngular__update' + this.computeHash([]), () => this.getProcessedCountValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProcessedCountValueForAngular__update' + this.computeHash([]), () => this.getProcessedCountValueForAngular__update())
        )).then(__v => this.getProcessedCountValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProcessedCountValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProcessedCountValue(__regObsToDomainObj, __regObsToStateVar);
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

    public getErrorCountValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.number(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getErrorCount(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getErrorCountValueForAngular__CachedResult: string = undefined;
    public getErrorCountValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorCountValueForAngular__CachedResult === undefined) {
            this.getErrorCountValueForAngular__CachedResult = null;
            this.getErrorCountValueForAngular__update();
        }
        return this.getErrorCountValueForAngular__CachedResult;
    }

    public getErrorCountValueForAngular__update(): void {
        
        Promise.resolve(this.getErrorCountValueForAngular(
            this.createDomainObserverRegisterFunction('getErrorCountValueForAngular__update' + this.computeHash([]), () => this.getErrorCountValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorCountValueForAngular__update' + this.computeHash([]), () => this.getErrorCountValueForAngular__update())
        )).then(__v => this.getErrorCountValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorCountValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorCountValue(__regObsToDomainObj, __regObsToStateVar);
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

    public getDowntimeTimeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.milliseconds(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getDowntimeMs(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDowntimeTimeValueForAngular__CachedResult: string = undefined;
    public getDowntimeTimeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDowntimeTimeValueForAngular__CachedResult === undefined) {
            this.getDowntimeTimeValueForAngular__CachedResult = null;
            this.getDowntimeTimeValueForAngular__update();
        }
        return this.getDowntimeTimeValueForAngular__CachedResult;
    }

    public getDowntimeTimeValueForAngular__update(): void {
        
        Promise.resolve(this.getDowntimeTimeValueForAngular(
            this.createDomainObserverRegisterFunction('getDowntimeTimeValueForAngular__update' + this.computeHash([]), () => this.getDowntimeTimeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDowntimeTimeValueForAngular__update' + this.computeHash([]), () => this.getDowntimeTimeValueForAngular__update())
        )).then(__v => this.getDowntimeTimeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDowntimeTimeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDowntimeTimeValue(__regObsToDomainObj, __regObsToStateVar);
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

    public getPlantTimeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.milliseconds(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getSimulatedDurationMs(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getPlantTimeValueForAngular__CachedResult: string = undefined;
    public getPlantTimeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlantTimeValueForAngular__CachedResult === undefined) {
            this.getPlantTimeValueForAngular__CachedResult = null;
            this.getPlantTimeValueForAngular__update();
        }
        return this.getPlantTimeValueForAngular__CachedResult;
    }

    public getPlantTimeValueForAngular__update(): void {
        
        Promise.resolve(this.getPlantTimeValueForAngular(
            this.createDomainObserverRegisterFunction('getPlantTimeValueForAngular__update' + this.computeHash([]), () => this.getPlantTimeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlantTimeValueForAngular__update' + this.computeHash([]), () => this.getPlantTimeValueForAngular__update())
        )).then(__v => this.getPlantTimeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlantTimeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlantTimeValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText4Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Real duration (ms)";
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

    public getRealMillisecondsValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.milliseconds(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getRealDurationMs(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRealMillisecondsValueForAngular__CachedResult: string = undefined;
    public getRealMillisecondsValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealMillisecondsValueForAngular__CachedResult === undefined) {
            this.getRealMillisecondsValueForAngular__CachedResult = null;
            this.getRealMillisecondsValueForAngular__update();
        }
        return this.getRealMillisecondsValueForAngular__CachedResult;
    }

    public getRealMillisecondsValueForAngular__update(): void {
        
        Promise.resolve(this.getRealMillisecondsValueForAngular(
            this.createDomainObserverRegisterFunction('getRealMillisecondsValueForAngular__update' + this.computeHash([]), () => this.getRealMillisecondsValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealMillisecondsValueForAngular__update' + this.computeHash([]), () => this.getRealMillisecondsValueForAngular__update())
        )).then(__v => this.getRealMillisecondsValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealMillisecondsValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealMillisecondsValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText5Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Real duration (s)";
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

    public seconds(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getRealSecondsValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.seconds(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getDuration(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRealSecondsValueForAngular__CachedResult: string = undefined;
    public getRealSecondsValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealSecondsValueForAngular__CachedResult === undefined) {
            this.getRealSecondsValueForAngular__CachedResult = null;
            this.getRealSecondsValueForAngular__update();
        }
        return this.getRealSecondsValueForAngular__CachedResult;
    }

    public getRealSecondsValueForAngular__update(): void {
        
        Promise.resolve(this.getRealSecondsValueForAngular(
            this.createDomainObserverRegisterFunction('getRealSecondsValueForAngular__update' + this.computeHash([]), () => this.getRealSecondsValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealSecondsValueForAngular__update' + this.computeHash([]), () => this.getRealSecondsValueForAngular__update())
        )).then(__v => this.getRealSecondsValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealSecondsValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealSecondsValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText6Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Consumption";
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

    public wattHours(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getConsumptionEnergyValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.wattHours(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getConsumption(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getConsumptionEnergyValueForAngular__CachedResult: string = undefined;
    public getConsumptionEnergyValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionEnergyValueForAngular__CachedResult === undefined) {
            this.getConsumptionEnergyValueForAngular__CachedResult = null;
            this.getConsumptionEnergyValueForAngular__update();
        }
        return this.getConsumptionEnergyValueForAngular__CachedResult;
    }

    public getConsumptionEnergyValueForAngular__update(): void {
        
        Promise.resolve(this.getConsumptionEnergyValueForAngular(
            this.createDomainObserverRegisterFunction('getConsumptionEnergyValueForAngular__update' + this.computeHash([]), () => this.getConsumptionEnergyValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConsumptionEnergyValueForAngular__update' + this.computeHash([]), () => this.getConsumptionEnergyValueForAngular__update())
        )).then(__v => this.getConsumptionEnergyValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConsumptionEnergyValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConsumptionEnergyValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText7Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Throughput";
        return val_$;
    }

    private getGemText7ValueForAngular__CachedResult: string = undefined;
    public getGemText7ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText7ValueForAngular__CachedResult === undefined) {
            this.getGemText7ValueForAngular__CachedResult = null;
            this.getGemText7ValueForAngular__update();
        }
        return this.getGemText7ValueForAngular__CachedResult;
    }

    public getGemText7ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText7ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText7ValueForAngular__update' + this.computeHash([]), () => this.getGemText7ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText7ValueForAngular__update' + this.computeHash([]), () => this.getGemText7ValueForAngular__update())
        )).then(__v => this.getGemText7ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText7ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText7Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public throughput(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getThroughputRateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")) == null){
            return null;
        }
        const val_$: string = this.throughput(__regObsToDomainObj(__regObsToStateVar(this.getResult(__regObsToDomainObj, __regObsToStateVar), "_result")).getThroughput(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getThroughputRateValueForAngular__CachedResult: string = undefined;
    public getThroughputRateValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputRateValueForAngular__CachedResult === undefined) {
            this.getThroughputRateValueForAngular__CachedResult = null;
            this.getThroughputRateValueForAngular__update();
        }
        return this.getThroughputRateValueForAngular__CachedResult;
    }

    public getThroughputRateValueForAngular__update(): void {
        
        Promise.resolve(this.getThroughputRateValueForAngular(
            this.createDomainObserverRegisterFunction('getThroughputRateValueForAngular__update' + this.computeHash([]), () => this.getThroughputRateValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputRateValueForAngular__update' + this.computeHash([]), () => this.getThroughputRateValueForAngular__update())
        )).then(__v => this.getThroughputRateValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputRateValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputRateValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultValuesColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getResultValuesColGapForAngular__CachedResult: string = undefined;
    public getResultValuesColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultValuesColGapForAngular__CachedResult === undefined) {
            this.getResultValuesColGapForAngular__CachedResult = null;
            this.getResultValuesColGapForAngular__update();
        }
        return this.getResultValuesColGapForAngular__CachedResult;
    }

    public getResultValuesColGapForAngular__update(): void {
        
        Promise.resolve(this.getResultValuesColGapForAngular(
            this.createDomainObserverRegisterFunction('getResultValuesColGapForAngular__update' + this.computeHash([]), () => this.getResultValuesColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultValuesColGapForAngular__update' + this.computeHash([]), () => this.getResultValuesColGapForAngular__update())
        )).then(__v => this.getResultValuesColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultValuesColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultValuesColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultValuesRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getResultValuesRowGapForAngular__CachedResult: string = undefined;
    public getResultValuesRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultValuesRowGapForAngular__CachedResult === undefined) {
            this.getResultValuesRowGapForAngular__CachedResult = null;
            this.getResultValuesRowGapForAngular__update();
        }
        return this.getResultValuesRowGapForAngular__CachedResult;
    }

    public getResultValuesRowGapForAngular__update(): void {
        
        Promise.resolve(this.getResultValuesRowGapForAngular(
            this.createDomainObserverRegisterFunction('getResultValuesRowGapForAngular__update' + this.computeHash([]), () => this.getResultValuesRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultValuesRowGapForAngular__update' + this.computeHash([]), () => this.getResultValuesRowGapForAngular__update())
        )).then(__v => this.getResultValuesRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultValuesRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultValuesRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getResultColumnHeightForAngular__CachedResult: string = undefined;
    public getResultColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultColumnHeightForAngular__CachedResult === undefined) {
            this.getResultColumnHeightForAngular__CachedResult = null;
            this.getResultColumnHeightForAngular__update();
        }
        return this.getResultColumnHeightForAngular__CachedResult;
    }

    public getResultColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getResultColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getResultColumnHeightForAngular__update' + this.computeHash([]), () => this.getResultColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultColumnHeightForAngular__update' + this.computeHash([]), () => this.getResultColumnHeightForAngular__update())
        )).then(__v => this.getResultColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initResult() {
        if (!this._resultSetExternally){
            if (this.gui_simulation_ComparedResult_result_RoutingId != null){
                this.setResultInternal((await DtpsManager.getSimMachineResultSure(this.gui_simulation_ComparedResult_result_RoutingId)));
            } else {
                this.setResultInternal((await DtpsManager.simMachineResultBuilder()));
            }
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initResult();
    }

    public destroy() {
    }
}
ComparedResultTOP["__class"] = "gui.simulation.ComparedResultTOP";



