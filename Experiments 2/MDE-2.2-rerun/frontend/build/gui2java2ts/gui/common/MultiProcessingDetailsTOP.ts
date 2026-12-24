/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class MultiProcessingDetailsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = MultiProcessingDetailsTOP.nextId++;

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
            let hash: number = MultiProcessingDetailsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.common.MultiProcessingDetails" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.common.MultiProcessingDetails" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _station: MonitoringMultiProcessing;

    _stationSetExternally: boolean;

    public gui_common_MultiProcessingDetails_station_RoutingId: number;

    public constructor() {
        if (this._station === undefined) { this._station = null; }
        this._stationSetExternally = false;
        if (this.gui_common_MultiProcessingDetails_station_RoutingId === undefined) { this.gui_common_MultiProcessingDetails_station_RoutingId = null; }
    }

    public getStation(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMultiProcessing {
        return this._station;
    }

    private getStationForAngular__CachedResult: MonitoringMultiProcessing = undefined;
    public getStationForAngular__ChangeDetection(): MonitoringMultiProcessing {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStationForAngular__CachedResult === undefined) {
            this.getStationForAngular__CachedResult = null;
            this.getStationForAngular__update();
        }
        return this.getStationForAngular__CachedResult;
    }

    public getStationForAngular__update(): void {
        
        Promise.resolve(this.getStationForAngular(
            this.createDomainObserverRegisterFunction('getStationForAngular__update' + this.computeHash([]), () => this.getStationForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStationForAngular__update' + this.computeHash([]), () => this.getStationForAngular__update())
        )).then(__v => this.getStationForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStationForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMultiProcessing {
        return __regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station"));
    }

    public notifyStationObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_station", "gui.common.MultiProcessingDetails" + this.uniqueIdentifier);
        this.getStationForAngular__update();
    }

    public setStation(val: MonitoringMultiProcessing) {
        this._stationSetExternally = true;
        this._station = val;
        this.notifyStationObservers();
    }

    setStationInternal(val: MonitoringMultiProcessing) {
        this._station = val;
    }

    public getGemText0Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Conveyor running";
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

    public yesNo(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getConveyorRunningValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")).isConveyorRunning(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getConveyorRunningValueValueForAngular__CachedResult: string = undefined;
    public getConveyorRunningValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorRunningValueValueForAngular__CachedResult === undefined) {
            this.getConveyorRunningValueValueForAngular__CachedResult = null;
            this.getConveyorRunningValueValueForAngular__update();
        }
        return this.getConveyorRunningValueValueForAngular__CachedResult;
    }

    public getConveyorRunningValueValueForAngular__update(): void {
        
        Promise.resolve(this.getConveyorRunningValueValueForAngular(
            this.createDomainObserverRegisterFunction('getConveyorRunningValueValueForAngular__update' + this.computeHash([]), () => this.getConveyorRunningValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorRunningValueValueForAngular__update' + this.computeHash([]), () => this.getConveyorRunningValueValueForAngular__update())
        )).then(__v => this.getConveyorRunningValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorRunningValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorRunningValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Oven moving inward";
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

    public getOvenInwardValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")).isActOvenInward(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getOvenInwardValueValueForAngular__CachedResult: string = undefined;
    public getOvenInwardValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenInwardValueValueForAngular__CachedResult === undefined) {
            this.getOvenInwardValueValueForAngular__CachedResult = null;
            this.getOvenInwardValueValueForAngular__update();
        }
        return this.getOvenInwardValueValueForAngular__CachedResult;
    }

    public getOvenInwardValueValueForAngular__update(): void {
        
        Promise.resolve(this.getOvenInwardValueValueForAngular(
            this.createDomainObserverRegisterFunction('getOvenInwardValueValueForAngular__update' + this.computeHash([]), () => this.getOvenInwardValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOvenInwardValueValueForAngular__update' + this.computeHash([]), () => this.getOvenInwardValueValueForAngular__update())
        )).then(__v => this.getOvenInwardValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOvenInwardValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOvenInwardValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Oven sensor";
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

    public getSensOvenValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")).isSensOven(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSensOvenValueValueForAngular__CachedResult: string = undefined;
    public getSensOvenValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSensOvenValueValueForAngular__CachedResult === undefined) {
            this.getSensOvenValueValueForAngular__CachedResult = null;
            this.getSensOvenValueValueForAngular__update();
        }
        return this.getSensOvenValueValueForAngular__CachedResult;
    }

    public getSensOvenValueValueForAngular__update(): void {
        
        Promise.resolve(this.getSensOvenValueValueForAngular(
            this.createDomainObserverRegisterFunction('getSensOvenValueValueForAngular__update' + this.computeHash([]), () => this.getSensOvenValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSensOvenValueValueForAngular__update' + this.computeHash([]), () => this.getSensOvenValueValueForAngular__update())
        )).then(__v => this.getSensOvenValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSensOvenValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSensOvenValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText3Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Oven light";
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

    public getOvenLightValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")).isOvenLight(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getOvenLightValueValueForAngular__CachedResult: string = undefined;
    public getOvenLightValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenLightValueValueForAngular__CachedResult === undefined) {
            this.getOvenLightValueValueForAngular__CachedResult = null;
            this.getOvenLightValueValueForAngular__update();
        }
        return this.getOvenLightValueValueForAngular__CachedResult;
    }

    public getOvenLightValueValueForAngular__update(): void {
        
        Promise.resolve(this.getOvenLightValueValueForAngular(
            this.createDomainObserverRegisterFunction('getOvenLightValueValueForAngular__update' + this.computeHash([]), () => this.getOvenLightValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOvenLightValueValueForAngular__update' + this.computeHash([]), () => this.getOvenLightValueValueForAngular__update())
        )).then(__v => this.getOvenLightValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOvenLightValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOvenLightValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText4Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Gripper moving to oven";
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

    public getGripperToOvenValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")).isActGripperToOven(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGripperToOvenValueValueForAngular__CachedResult: string = undefined;
    public getGripperToOvenValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToOvenValueValueForAngular__CachedResult === undefined) {
            this.getGripperToOvenValueValueForAngular__CachedResult = null;
            this.getGripperToOvenValueValueForAngular__update();
        }
        return this.getGripperToOvenValueValueForAngular__CachedResult;
    }

    public getGripperToOvenValueValueForAngular__update(): void {
        
        Promise.resolve(this.getGripperToOvenValueValueForAngular(
            this.createDomainObserverRegisterFunction('getGripperToOvenValueValueForAngular__update' + this.computeHash([]), () => this.getGripperToOvenValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToOvenValueValueForAngular__update' + this.computeHash([]), () => this.getGripperToOvenValueValueForAngular__update())
        )).then(__v => this.getGripperToOvenValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperToOvenValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripperToOvenValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText5Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Turntable at vacuum gripper";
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

    public getTurntableVacuumValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")).isSensTurntablePosVacuum(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTurntableVacuumValueValueForAngular__CachedResult: string = undefined;
    public getTurntableVacuumValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTurntableVacuumValueValueForAngular__CachedResult === undefined) {
            this.getTurntableVacuumValueValueForAngular__CachedResult = null;
            this.getTurntableVacuumValueValueForAngular__update();
        }
        return this.getTurntableVacuumValueValueForAngular__CachedResult;
    }

    public getTurntableVacuumValueValueForAngular__update(): void {
        
        Promise.resolve(this.getTurntableVacuumValueValueForAngular(
            this.createDomainObserverRegisterFunction('getTurntableVacuumValueValueForAngular__update' + this.computeHash([]), () => this.getTurntableVacuumValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTurntableVacuumValueValueForAngular__update' + this.computeHash([]), () => this.getTurntableVacuumValueValueForAngular__update())
        )).then(__v => this.getTurntableVacuumValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTurntableVacuumValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTurntableVacuumValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText6Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Turntable turning clockwise";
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

    public getClockwiseValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")).isActRotClockwise(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getClockwiseValueValueForAngular__CachedResult: string = undefined;
    public getClockwiseValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getClockwiseValueValueForAngular__CachedResult === undefined) {
            this.getClockwiseValueValueForAngular__CachedResult = null;
            this.getClockwiseValueValueForAngular__update();
        }
        return this.getClockwiseValueValueForAngular__CachedResult;
    }

    public getClockwiseValueValueForAngular__update(): void {
        
        Promise.resolve(this.getClockwiseValueValueForAngular(
            this.createDomainObserverRegisterFunction('getClockwiseValueValueForAngular__update' + this.computeHash([]), () => this.getClockwiseValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getClockwiseValueValueForAngular__update' + this.computeHash([]), () => this.getClockwiseValueValueForAngular__update())
        )).then(__v => this.getClockwiseValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getClockwiseValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getClockwiseValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText7Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Turntable at saw";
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

    public getTurntableSawValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")).isSensTurntablePosSaw(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTurntableSawValueValueForAngular__CachedResult: string = undefined;
    public getTurntableSawValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTurntableSawValueValueForAngular__CachedResult === undefined) {
            this.getTurntableSawValueValueForAngular__CachedResult = null;
            this.getTurntableSawValueValueForAngular__update();
        }
        return this.getTurntableSawValueValueForAngular__CachedResult;
    }

    public getTurntableSawValueValueForAngular__update(): void {
        
        Promise.resolve(this.getTurntableSawValueValueForAngular(
            this.createDomainObserverRegisterFunction('getTurntableSawValueValueForAngular__update' + this.computeHash([]), () => this.getTurntableSawValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTurntableSawValueValueForAngular__update' + this.computeHash([]), () => this.getTurntableSawValueValueForAngular__update())
        )).then(__v => this.getTurntableSawValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTurntableSawValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTurntableSawValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText8Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Saw active";
        return val_$;
    }

    private getGemText8ValueForAngular__CachedResult: string = undefined;
    public getGemText8ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText8ValueForAngular__CachedResult === undefined) {
            this.getGemText8ValueForAngular__CachedResult = null;
            this.getGemText8ValueForAngular__update();
        }
        return this.getGemText8ValueForAngular__CachedResult;
    }

    public getGemText8ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText8ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText8ValueForAngular__update' + this.computeHash([]), () => this.getGemText8ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText8ValueForAngular__update' + this.computeHash([]), () => this.getGemText8ValueForAngular__update())
        )).then(__v => this.getGemText8ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText8ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText8Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSawValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")).isActSaw(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSawValueValueForAngular__CachedResult: string = undefined;
    public getSawValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSawValueValueForAngular__CachedResult === undefined) {
            this.getSawValueValueForAngular__CachedResult = null;
            this.getSawValueValueForAngular__update();
        }
        return this.getSawValueValueForAngular__CachedResult;
    }

    public getSawValueValueForAngular__update(): void {
        
        Promise.resolve(this.getSawValueValueForAngular(
            this.createDomainObserverRegisterFunction('getSawValueValueForAngular__update' + this.computeHash([]), () => this.getSawValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSawValueValueForAngular__update' + this.computeHash([]), () => this.getSawValueValueForAngular__update())
        )).then(__v => this.getSawValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSawValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSawValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText9Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Conveyor moving forward";
        return val_$;
    }

    private getGemText9ValueForAngular__CachedResult: string = undefined;
    public getGemText9ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText9ValueForAngular__CachedResult === undefined) {
            this.getGemText9ValueForAngular__CachedResult = null;
            this.getGemText9ValueForAngular__update();
        }
        return this.getGemText9ValueForAngular__CachedResult;
    }

    public getGemText9ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText9ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText9ValueForAngular__update' + this.computeHash([]), () => this.getGemText9ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText9ValueForAngular__update' + this.computeHash([]), () => this.getGemText9ValueForAngular__update())
        )).then(__v => this.getGemText9ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText9ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText9Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorForwardValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")).isConveyorForward(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getConveyorForwardValueValueForAngular__CachedResult: string = undefined;
    public getConveyorForwardValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorForwardValueValueForAngular__CachedResult === undefined) {
            this.getConveyorForwardValueValueForAngular__CachedResult = null;
            this.getConveyorForwardValueValueForAngular__update();
        }
        return this.getConveyorForwardValueValueForAngular__CachedResult;
    }

    public getConveyorForwardValueValueForAngular__update(): void {
        
        Promise.resolve(this.getConveyorForwardValueValueForAngular(
            this.createDomainObserverRegisterFunction('getConveyorForwardValueValueForAngular__update' + this.computeHash([]), () => this.getConveyorForwardValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorForwardValueValueForAngular__update' + this.computeHash([]), () => this.getConveyorForwardValueValueForAngular__update())
        )).then(__v => this.getConveyorForwardValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorForwardValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorForwardValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText10Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Compressor on";
        return val_$;
    }

    private getGemText10ValueForAngular__CachedResult: string = undefined;
    public getGemText10ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText10ValueForAngular__CachedResult === undefined) {
            this.getGemText10ValueForAngular__CachedResult = null;
            this.getGemText10ValueForAngular__update();
        }
        return this.getGemText10ValueForAngular__CachedResult;
    }

    public getGemText10ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText10ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText10ValueForAngular__update' + this.computeHash([]), () => this.getGemText10ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText10ValueForAngular__update' + this.computeHash([]), () => this.getGemText10ValueForAngular__update())
        )).then(__v => this.getGemText10ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText10ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText10Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCompressorValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getStation(__regObsToDomainObj, __regObsToStateVar), "_station")).isCompressor(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCompressorValueValueForAngular__CachedResult: string = undefined;
    public getCompressorValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCompressorValueValueForAngular__CachedResult === undefined) {
            this.getCompressorValueValueForAngular__CachedResult = null;
            this.getCompressorValueValueForAngular__update();
        }
        return this.getCompressorValueValueForAngular__CachedResult;
    }

    public getCompressorValueValueForAngular__update(): void {
        
        Promise.resolve(this.getCompressorValueValueForAngular(
            this.createDomainObserverRegisterFunction('getCompressorValueValueForAngular__update' + this.computeHash([]), () => this.getCompressorValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCompressorValueValueForAngular__update' + this.computeHash([]), () => this.getCompressorValueValueForAngular__update())
        )).then(__v => this.getCompressorValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCompressorValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCompressorValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTypeGridColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getTypeGridColGapForAngular__CachedResult: string = undefined;
    public getTypeGridColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTypeGridColGapForAngular__CachedResult === undefined) {
            this.getTypeGridColGapForAngular__CachedResult = null;
            this.getTypeGridColGapForAngular__update();
        }
        return this.getTypeGridColGapForAngular__CachedResult;
    }

    public getTypeGridColGapForAngular__update(): void {
        
        Promise.resolve(this.getTypeGridColGapForAngular(
            this.createDomainObserverRegisterFunction('getTypeGridColGapForAngular__update' + this.computeHash([]), () => this.getTypeGridColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTypeGridColGapForAngular__update' + this.computeHash([]), () => this.getTypeGridColGapForAngular__update())
        )).then(__v => this.getTypeGridColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTypeGridColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTypeGridColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTypeGridRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getTypeGridRowGapForAngular__CachedResult: string = undefined;
    public getTypeGridRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTypeGridRowGapForAngular__CachedResult === undefined) {
            this.getTypeGridRowGapForAngular__CachedResult = null;
            this.getTypeGridRowGapForAngular__update();
        }
        return this.getTypeGridRowGapForAngular__CachedResult;
    }

    public getTypeGridRowGapForAngular__update(): void {
        
        Promise.resolve(this.getTypeGridRowGapForAngular(
            this.createDomainObserverRegisterFunction('getTypeGridRowGapForAngular__update' + this.computeHash([]), () => this.getTypeGridRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTypeGridRowGapForAngular__update' + this.computeHash([]), () => this.getTypeGridRowGapForAngular__update())
        )).then(__v => this.getTypeGridRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTypeGridRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTypeGridRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    async initStation() {
        if (!this._stationSetExternally){
            if (this.gui_common_MultiProcessingDetails_station_RoutingId != null){
                this.setStationInternal((await DtpsManager.getMonitoringMultiProcessingSure(this.gui_common_MultiProcessingDetails_station_RoutingId)));
            } else {
                this.setStationInternal((await DtpsManager.monitoringMultiProcessingBuilder()));
            }
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initStation();
    }

    public destroy() {
    }
}
MultiProcessingDetailsTOP["__class"] = "gui.common.MultiProcessingDetailsTOP";



