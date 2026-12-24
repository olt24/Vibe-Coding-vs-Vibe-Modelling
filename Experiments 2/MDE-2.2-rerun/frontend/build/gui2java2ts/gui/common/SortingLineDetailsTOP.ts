/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SortingLineDetailsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SortingLineDetailsTOP.nextId++;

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
            let hash: number = SortingLineDetailsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.common.SortingLineDetails" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.common.SortingLineDetails" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _sortingLine: MonitoringSortingLine;

    _sortingLineSetExternally: boolean;

    public gui_common_SortingLineDetails_sortingLine_RoutingId: number;

    public constructor() {
        if (this._sortingLine === undefined) { this._sortingLine = null; }
        this._sortingLineSetExternally = false;
        if (this.gui_common_SortingLineDetails_sortingLine_RoutingId === undefined) { this.gui_common_SortingLineDetails_sortingLine_RoutingId = null; }
    }

    public getSortingLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringSortingLine {
        return this._sortingLine;
    }

    private getSortingLineForAngular__CachedResult: MonitoringSortingLine = undefined;
    public getSortingLineForAngular__ChangeDetection(): MonitoringSortingLine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineForAngular__CachedResult === undefined) {
            this.getSortingLineForAngular__CachedResult = null;
            this.getSortingLineForAngular__update();
        }
        return this.getSortingLineForAngular__CachedResult;
    }

    public getSortingLineForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineForAngular__update' + this.computeHash([]), () => this.getSortingLineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineForAngular__update' + this.computeHash([]), () => this.getSortingLineForAngular__update())
        )).then(__v => this.getSortingLineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringSortingLine {
        return __regObsToDomainObj(__regObsToStateVar(this.getSortingLine(__regObsToDomainObj, __regObsToStateVar), "_sortingLine"));
    }

    public notifySortingLineObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_sortingLine", "gui.common.SortingLineDetails" + this.uniqueIdentifier);
        this.getSortingLineForAngular__update();
    }

    public setSortingLine(val: MonitoringSortingLine) {
        this._sortingLineSetExternally = true;
        this._sortingLine = val;
        this.notifySortingLineObservers();
    }

    setSortingLineInternal(val: MonitoringSortingLine) {
        this._sortingLine = val;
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
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSortingLine(__regObsToDomainObj, __regObsToStateVar), "_sortingLine")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getSortingLine(__regObsToDomainObj, __regObsToStateVar), "_sortingLine")).isConveyorRunning(), __regObsToDomainObj, __regObsToStateVar);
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
        const val_$: string = "Compressor running";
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

    public getCompressorRunningValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSortingLine(__regObsToDomainObj, __regObsToStateVar), "_sortingLine")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getSortingLine(__regObsToDomainObj, __regObsToStateVar), "_sortingLine")).isCompressorRunning(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCompressorRunningValueValueForAngular__CachedResult: string = undefined;
    public getCompressorRunningValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCompressorRunningValueValueForAngular__CachedResult === undefined) {
            this.getCompressorRunningValueValueForAngular__CachedResult = null;
            this.getCompressorRunningValueValueForAngular__update();
        }
        return this.getCompressorRunningValueValueForAngular__CachedResult;
    }

    public getCompressorRunningValueValueForAngular__update(): void {
        
        Promise.resolve(this.getCompressorRunningValueValueForAngular(
            this.createDomainObserverRegisterFunction('getCompressorRunningValueValueForAngular__update' + this.computeHash([]), () => this.getCompressorRunningValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCompressorRunningValueValueForAngular__update' + this.computeHash([]), () => this.getCompressorRunningValueValueForAngular__update())
        )).then(__v => this.getCompressorRunningValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCompressorRunningValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCompressorRunningValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Red ejector active";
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

    public getRedEjectorValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSortingLine(__regObsToDomainObj, __regObsToStateVar), "_sortingLine")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getSortingLine(__regObsToDomainObj, __regObsToStateVar), "_sortingLine")).isActRedEjector(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRedEjectorValueValueForAngular__CachedResult: string = undefined;
    public getRedEjectorValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRedEjectorValueValueForAngular__CachedResult === undefined) {
            this.getRedEjectorValueValueForAngular__CachedResult = null;
            this.getRedEjectorValueValueForAngular__update();
        }
        return this.getRedEjectorValueValueForAngular__CachedResult;
    }

    public getRedEjectorValueValueForAngular__update(): void {
        
        Promise.resolve(this.getRedEjectorValueValueForAngular(
            this.createDomainObserverRegisterFunction('getRedEjectorValueValueForAngular__update' + this.computeHash([]), () => this.getRedEjectorValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRedEjectorValueValueForAngular__update' + this.computeHash([]), () => this.getRedEjectorValueValueForAngular__update())
        )).then(__v => this.getRedEjectorValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRedEjectorValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRedEjectorValueValue(__regObsToDomainObj, __regObsToStateVar);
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

    async initSortingLine() {
        if (!this._sortingLineSetExternally){
            if (this.gui_common_SortingLineDetails_sortingLine_RoutingId != null){
                this.setSortingLineInternal((await DtpsManager.getMonitoringSortingLineSure(this.gui_common_SortingLineDetails_sortingLine_RoutingId)));
            } else {
                this.setSortingLineInternal((await DtpsManager.monitoringSortingLineBuilder()));
            }
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSortingLine();
    }

    public destroy() {
    }
}
SortingLineDetailsTOP["__class"] = "gui.common.SortingLineDetailsTOP";



