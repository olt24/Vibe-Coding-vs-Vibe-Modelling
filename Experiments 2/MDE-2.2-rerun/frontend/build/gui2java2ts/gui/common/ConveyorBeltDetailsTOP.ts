/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class ConveyorBeltDetailsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ConveyorBeltDetailsTOP.nextId++;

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
            let hash: number = ConveyorBeltDetailsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.common.ConveyorBeltDetails" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.common.ConveyorBeltDetails" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _belt: MonitoringConveyorBelt;

    _beltSetExternally: boolean;

    public gui_common_ConveyorBeltDetails_belt_RoutingId: number;

    public constructor() {
        if (this._belt === undefined) { this._belt = null; }
        this._beltSetExternally = false;
        if (this.gui_common_ConveyorBeltDetails_belt_RoutingId === undefined) { this.gui_common_ConveyorBeltDetails_belt_RoutingId = null; }
    }

    public getBelt(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringConveyorBelt {
        return this._belt;
    }

    private getBeltForAngular__CachedResult: MonitoringConveyorBelt = undefined;
    public getBeltForAngular__ChangeDetection(): MonitoringConveyorBelt {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltForAngular__CachedResult === undefined) {
            this.getBeltForAngular__CachedResult = null;
            this.getBeltForAngular__update();
        }
        return this.getBeltForAngular__CachedResult;
    }

    public getBeltForAngular__update(): void {
        
        Promise.resolve(this.getBeltForAngular(
            this.createDomainObserverRegisterFunction('getBeltForAngular__update' + this.computeHash([]), () => this.getBeltForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltForAngular__update' + this.computeHash([]), () => this.getBeltForAngular__update())
        )).then(__v => this.getBeltForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringConveyorBelt {
        return __regObsToDomainObj(__regObsToStateVar(this.getBelt(__regObsToDomainObj, __regObsToStateVar), "_belt"));
    }

    public notifyBeltObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_belt", "gui.common.ConveyorBeltDetails" + this.uniqueIdentifier);
        this.getBeltForAngular__update();
    }

    public setBelt(val: MonitoringConveyorBelt) {
        this._beltSetExternally = true;
        this._belt = val;
        this.notifyBeltObservers();
    }

    setBeltInternal(val: MonitoringConveyorBelt) {
        this._belt = val;
    }

    public getGemText0Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Direction";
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

    public direction(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDirectionValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getBelt(__regObsToDomainObj, __regObsToStateVar), "_belt")) == null){
            return null;
        }
        const val_$: string = this.direction(__regObsToDomainObj(__regObsToStateVar(this.getBelt(__regObsToDomainObj, __regObsToStateVar), "_belt")).isForward(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDirectionValueValueForAngular__CachedResult: string = undefined;
    public getDirectionValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDirectionValueValueForAngular__CachedResult === undefined) {
            this.getDirectionValueValueForAngular__CachedResult = null;
            this.getDirectionValueValueForAngular__update();
        }
        return this.getDirectionValueValueForAngular__CachedResult;
    }

    public getDirectionValueValueForAngular__update(): void {
        
        Promise.resolve(this.getDirectionValueValueForAngular(
            this.createDomainObserverRegisterFunction('getDirectionValueValueForAngular__update' + this.computeHash([]), () => this.getDirectionValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDirectionValueValueForAngular__update' + this.computeHash([]), () => this.getDirectionValueValueForAngular__update())
        )).then(__v => this.getDirectionValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDirectionValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDirectionValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Conveyor running";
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

    public yesNo(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getConveyorRunningValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getBelt(__regObsToDomainObj, __regObsToStateVar), "_belt")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getBelt(__regObsToDomainObj, __regObsToStateVar), "_belt")).isConveyorRunning(), __regObsToDomainObj, __regObsToStateVar);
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

    async initBelt() {
        if (!this._beltSetExternally){
            if (this.gui_common_ConveyorBeltDetails_belt_RoutingId != null){
                this.setBeltInternal((await DtpsManager.getMonitoringConveyorBeltSure(this.gui_common_ConveyorBeltDetails_belt_RoutingId)));
            } else {
                this.setBeltInternal((await DtpsManager.monitoringConveyorBeltBuilder()));
            }
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initBelt();
    }

    public destroy() {
    }
}
ConveyorBeltDetailsTOP["__class"] = "gui.common.ConveyorBeltDetailsTOP";



