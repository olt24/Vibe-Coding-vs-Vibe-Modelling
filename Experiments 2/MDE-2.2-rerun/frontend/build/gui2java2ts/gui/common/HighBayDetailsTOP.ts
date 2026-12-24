/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { MonitoringHighBay } from 'dtps/MonitoringHighBay';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class HighBayDetailsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = HighBayDetailsTOP.nextId++;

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
            let hash: number = HighBayDetailsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.common.HighBayDetails" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.common.HighBayDetails" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _highBay: MonitoringHighBay;

    _highBaySetExternally: boolean;

    public gui_common_HighBayDetails_highBay_RoutingId: number;

    public constructor() {
        if (this._highBay === undefined) { this._highBay = null; }
        this._highBaySetExternally = false;
        if (this.gui_common_HighBayDetails_highBay_RoutingId === undefined) { this.gui_common_HighBayDetails_highBay_RoutingId = null; }
    }

    public getHighBay(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringHighBay {
        return this._highBay;
    }

    private getHighBayForAngular__CachedResult: MonitoringHighBay = undefined;
    public getHighBayForAngular__ChangeDetection(): MonitoringHighBay {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayForAngular__CachedResult === undefined) {
            this.getHighBayForAngular__CachedResult = null;
            this.getHighBayForAngular__update();
        }
        return this.getHighBayForAngular__CachedResult;
    }

    public getHighBayForAngular__update(): void {
        
        Promise.resolve(this.getHighBayForAngular(
            this.createDomainObserverRegisterFunction('getHighBayForAngular__update' + this.computeHash([]), () => this.getHighBayForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayForAngular__update' + this.computeHash([]), () => this.getHighBayForAngular__update())
        )).then(__v => this.getHighBayForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringHighBay {
        return __regObsToDomainObj(__regObsToStateVar(this.getHighBay(__regObsToDomainObj, __regObsToStateVar), "_highBay"));
    }

    public notifyHighBayObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_highBay", "gui.common.HighBayDetails" + this.uniqueIdentifier);
        this.getHighBayForAngular__update();
    }

    public setHighBay(val: MonitoringHighBay) {
        this._highBaySetExternally = true;
        this._highBay = val;
        this.notifyHighBayObservers();
    }

    setHighBayInternal(val: MonitoringHighBay) {
        this._highBay = val;
    }

    public getGemText0Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Moving down";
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

    public getDownValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getHighBay(__regObsToDomainObj, __regObsToStateVar), "_highBay")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getHighBay(__regObsToDomainObj, __regObsToStateVar), "_highBay")).isActDown(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDownValueValueForAngular__CachedResult: string = undefined;
    public getDownValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDownValueValueForAngular__CachedResult === undefined) {
            this.getDownValueValueForAngular__CachedResult = null;
            this.getDownValueValueForAngular__update();
        }
        return this.getDownValueValueForAngular__CachedResult;
    }

    public getDownValueValueForAngular__update(): void {
        
        Promise.resolve(this.getDownValueValueForAngular(
            this.createDomainObserverRegisterFunction('getDownValueValueForAngular__update' + this.computeHash([]), () => this.getDownValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDownValueValueForAngular__update' + this.computeHash([]), () => this.getDownValueValueForAngular__update())
        )).then(__v => this.getDownValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDownValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDownValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Moving up";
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

    public getUpValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getHighBay(__regObsToDomainObj, __regObsToStateVar), "_highBay")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getHighBay(__regObsToDomainObj, __regObsToStateVar), "_highBay")).isActUp(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getUpValueValueForAngular__CachedResult: string = undefined;
    public getUpValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUpValueValueForAngular__CachedResult === undefined) {
            this.getUpValueValueForAngular__CachedResult = null;
            this.getUpValueValueForAngular__update();
        }
        return this.getUpValueValueForAngular__CachedResult;
    }

    public getUpValueValueForAngular__update(): void {
        
        Promise.resolve(this.getUpValueValueForAngular(
            this.createDomainObserverRegisterFunction('getUpValueValueForAngular__update' + this.computeHash([]), () => this.getUpValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUpValueValueForAngular__update' + this.computeHash([]), () => this.getUpValueValueForAngular__update())
        )).then(__v => this.getUpValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUpValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUpValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Cantilever moving forward";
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

    public getCantileverForwardValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getHighBay(__regObsToDomainObj, __regObsToStateVar), "_highBay")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getHighBay(__regObsToDomainObj, __regObsToStateVar), "_highBay")).isActCantileverForward(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCantileverForwardValueValueForAngular__CachedResult: string = undefined;
    public getCantileverForwardValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCantileverForwardValueValueForAngular__CachedResult === undefined) {
            this.getCantileverForwardValueValueForAngular__CachedResult = null;
            this.getCantileverForwardValueValueForAngular__update();
        }
        return this.getCantileverForwardValueValueForAngular__CachedResult;
    }

    public getCantileverForwardValueValueForAngular__update(): void {
        
        Promise.resolve(this.getCantileverForwardValueValueForAngular(
            this.createDomainObserverRegisterFunction('getCantileverForwardValueValueForAngular__update' + this.computeHash([]), () => this.getCantileverForwardValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCantileverForwardValueValueForAngular__update' + this.computeHash([]), () => this.getCantileverForwardValueValueForAngular__update())
        )).then(__v => this.getCantileverForwardValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCantileverForwardValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCantileverForwardValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText3Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Cantilever moving backward";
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

    public getCantileverBackwardValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getHighBay(__regObsToDomainObj, __regObsToStateVar), "_highBay")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getHighBay(__regObsToDomainObj, __regObsToStateVar), "_highBay")).isActCantileverBackward(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCantileverBackwardValueValueForAngular__CachedResult: string = undefined;
    public getCantileverBackwardValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCantileverBackwardValueValueForAngular__CachedResult === undefined) {
            this.getCantileverBackwardValueValueForAngular__CachedResult = null;
            this.getCantileverBackwardValueValueForAngular__update();
        }
        return this.getCantileverBackwardValueValueForAngular__CachedResult;
    }

    public getCantileverBackwardValueValueForAngular__update(): void {
        
        Promise.resolve(this.getCantileverBackwardValueValueForAngular(
            this.createDomainObserverRegisterFunction('getCantileverBackwardValueValueForAngular__update' + this.computeHash([]), () => this.getCantileverBackwardValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCantileverBackwardValueValueForAngular__update' + this.computeHash([]), () => this.getCantileverBackwardValueValueForAngular__update())
        )).then(__v => this.getCantileverBackwardValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCantileverBackwardValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCantileverBackwardValueValue(__regObsToDomainObj, __regObsToStateVar);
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

    async initHighBay() {
        if (!this._highBaySetExternally){
            if (this.gui_common_HighBayDetails_highBay_RoutingId != null){
                this.setHighBayInternal((await DtpsManager.getMonitoringHighBaySure(this.gui_common_HighBayDetails_highBay_RoutingId)));
            } else {
                this.setHighBayInternal((await DtpsManager.monitoringHighBayBuilder()));
            }
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initHighBay();
    }

    public destroy() {
    }
}
HighBayDetailsTOP["__class"] = "gui.common.HighBayDetailsTOP";



