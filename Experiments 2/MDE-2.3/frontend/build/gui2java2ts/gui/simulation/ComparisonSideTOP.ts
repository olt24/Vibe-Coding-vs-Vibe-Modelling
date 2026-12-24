/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { SimMachine } from 'dtps/SimMachine';
import { Simulation } from 'dtps/Simulation';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class ComparisonSideTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ComparisonSideTOP.nextId++;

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
            let hash: number = ComparisonSideTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.ComparisonSide" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.ComparisonSide" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _run: Simulation;

    _runSetExternally: boolean;

    public gui_simulation_ComparisonSide_run_RoutingId: number;

    /*private*/ _expanded: boolean;

    _expandedSetExternally: boolean;

    public constructor() {
        if (this._run === undefined) { this._run = null; }
        this._runSetExternally = false;
        if (this.gui_simulation_ComparisonSide_run_RoutingId === undefined) { this.gui_simulation_ComparisonSide_run_RoutingId = null; }
        if (this._expanded === undefined) { this._expanded = null; }
        this._expandedSetExternally = false;
    }

    public getRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        return this._run;
    }

    private getRunForAngular__CachedResult: Simulation = undefined;
    public getRunForAngular__ChangeDetection(): Simulation {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunForAngular__CachedResult === undefined) {
            this.getRunForAngular__CachedResult = null;
            this.getRunForAngular__update();
        }
        return this.getRunForAngular__CachedResult;
    }

    public getRunForAngular__update(): void {
        
        Promise.resolve(this.getRunForAngular(
            this.createDomainObserverRegisterFunction('getRunForAngular__update' + this.computeHash([]), () => this.getRunForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunForAngular__update' + this.computeHash([]), () => this.getRunForAngular__update())
        )).then(__v => this.getRunForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        return __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run"));
    }

    public notifyRunObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_run", "gui.simulation.ComparisonSide" + this.uniqueIdentifier);
        this.getRunForAngular__update();
    }

    public setRun(val: Simulation) {
        this._runSetExternally = true;
        this._run = val;
        this.notifyRunObservers();
    }

    setRunInternal(val: Simulation) {
        this._run = val;
    }

    public isExpanded(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._expanded;
    }

    private isExpandedForAngular__CachedResult: boolean = undefined;
    public isExpandedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isExpandedForAngular__CachedResult === undefined) {
            this.isExpandedForAngular__CachedResult = null;
            this.isExpandedForAngular__update();
        }
        return this.isExpandedForAngular__CachedResult;
    }

    public isExpandedForAngular__update(): void {
        
        Promise.resolve(this.isExpandedForAngular(
            this.createDomainObserverRegisterFunction('isExpandedForAngular__update' + this.computeHash([]), () => this.isExpandedForAngular__update()),
            this.createStateVarObserverRegisterFunction('isExpandedForAngular__update' + this.computeHash([]), () => this.isExpandedForAngular__update())
        )).then(__v => this.isExpandedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isExpandedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isExpanded(__regObsToDomainObj, __regObsToStateVar), "_expanded");
    }

    public notifyExpandedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_expanded", "gui.simulation.ComparisonSide" + this.uniqueIdentifier);
        this.isExpandedForAngular__update();
    }

    public setExpanded(val: boolean) {
        this._expandedSetExternally = true;
        this._expanded = val;
        this.notifyExpandedObservers();
    }

    setExpandedInternal(val: boolean) {
        this._expanded = val;
    }

    public getTitle(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getSideTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getTitle(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSideTitleValueForAngular__CachedResult: string = undefined;
    public getSideTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSideTitleValueForAngular__CachedResult === undefined) {
            this.getSideTitleValueForAngular__CachedResult = null;
            this.getSideTitleValueForAngular__update();
        }
        return this.getSideTitleValueForAngular__CachedResult;
    }

    public getSideTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getSideTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getSideTitleValueForAngular__update' + this.computeHash([]), () => this.getSideTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSideTitleValueForAngular__update' + this.computeHash([]), () => this.getSideTitleValueForAngular__update())
        )).then(__v => this.getSideTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSideTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSideTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getTotalLabels(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getTotalLabelValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = label;
        return val_$;
    }

    private getTotalLabelValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getTotalLabelValueForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTotalLabelValueForAngular__CachedResult.get([label]) === undefined) {
            this.getTotalLabelValueForAngular__CachedResult.set([label], null);
            this.getTotalLabelValueForAngular__update(label);
        }
        return this.getTotalLabelValueForAngular__CachedResult.get([label]);
    }

    public getTotalLabelValueForAngular__update(label: string): void {
        
        Promise.resolve(this.getTotalLabelValueForAngular(label,
            this.createDomainObserverRegisterFunction('getTotalLabelValueForAngular__update' + this.computeHash([label]), () => this.getTotalLabelValueForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getTotalLabelValueForAngular__update' + this.computeHash([label]), () => this.getTotalLabelValueForAngular__update(label))
        )).then(__v => this.getTotalLabelValueForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getTotalLabelValueForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTotalLabelValue(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getTotalValue(val_$_$0: Simulation, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getTotalValueValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getTotalValue(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), label, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTotalValueValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getTotalValueValueForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTotalValueValueForAngular__CachedResult.get([label]) === undefined) {
            this.getTotalValueValueForAngular__CachedResult.set([label], null);
            this.getTotalValueValueForAngular__update(label);
        }
        return this.getTotalValueValueForAngular__CachedResult.get([label]);
    }

    public getTotalValueValueForAngular__update(label: string): void {
        
        Promise.resolve(this.getTotalValueValueForAngular(label,
            this.createDomainObserverRegisterFunction('getTotalValueValueForAngular__update' + this.computeHash([label]), () => this.getTotalValueValueForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getTotalValueValueForAngular__update' + this.computeHash([label]), () => this.getTotalValueValueForAngular__update(label))
        )).then(__v => this.getTotalValueValueForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ async getTotalValueValueForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getTotalValueValue(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getTotalLineHeight(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTotalLineHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getTotalLineHeightForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTotalLineHeightForAngular__CachedResult.get([label]) === undefined) {
            this.getTotalLineHeightForAngular__CachedResult.set([label], null);
            this.getTotalLineHeightForAngular__update(label);
        }
        return this.getTotalLineHeightForAngular__CachedResult.get([label]);
    }

    public getTotalLineHeightForAngular__update(label: string): void {
        
        Promise.resolve(this.getTotalLineHeightForAngular(label,
            this.createDomainObserverRegisterFunction('getTotalLineHeightForAngular__update' + this.computeHash([label]), () => this.getTotalLineHeightForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getTotalLineHeightForAngular__update' + this.computeHash([label]), () => this.getTotalLineHeightForAngular__update(label))
        )).then(__v => this.getTotalLineHeightForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getTotalLineHeightForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTotalLineHeight(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getTotalLineHAlign(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "space-between";
        return val_$;
    }

    private getTotalLineHAlignForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getTotalLineHAlignForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTotalLineHAlignForAngular__CachedResult.get([label]) === undefined) {
            this.getTotalLineHAlignForAngular__CachedResult.set([label], null);
            this.getTotalLineHAlignForAngular__update(label);
        }
        return this.getTotalLineHAlignForAngular__CachedResult.get([label]);
    }

    public getTotalLineHAlignForAngular__update(label: string): void {
        
        Promise.resolve(this.getTotalLineHAlignForAngular(label,
            this.createDomainObserverRegisterFunction('getTotalLineHAlignForAngular__update' + this.computeHash([label]), () => this.getTotalLineHAlignForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getTotalLineHAlignForAngular__update' + this.computeHash([label]), () => this.getTotalLineHAlignForAngular__update(label))
        )).then(__v => this.getTotalLineHAlignForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getTotalLineHAlignForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTotalLineHAlign(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getTotalLineColGap(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getTotalLineColGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getTotalLineColGapForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTotalLineColGapForAngular__CachedResult.get([label]) === undefined) {
            this.getTotalLineColGapForAngular__CachedResult.set([label], null);
            this.getTotalLineColGapForAngular__update(label);
        }
        return this.getTotalLineColGapForAngular__CachedResult.get([label]);
    }

    public getTotalLineColGapForAngular__update(label: string): void {
        
        Promise.resolve(this.getTotalLineColGapForAngular(label,
            this.createDomainObserverRegisterFunction('getTotalLineColGapForAngular__update' + this.computeHash([label]), () => this.getTotalLineColGapForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getTotalLineColGapForAngular__update' + this.computeHash([label]), () => this.getTotalLineColGapForAngular__update(label))
        )).then(__v => this.getTotalLineColGapForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getTotalLineColGapForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTotalLineColGap(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt0Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getTotalLabels(__regObsToDomainObj, __regObsToStateVar)));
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

    public getTotalLinesHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTotalLinesHeightForAngular__CachedResult: string = undefined;
    public getTotalLinesHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTotalLinesHeightForAngular__CachedResult === undefined) {
            this.getTotalLinesHeightForAngular__CachedResult = null;
            this.getTotalLinesHeightForAngular__update();
        }
        return this.getTotalLinesHeightForAngular__CachedResult;
    }

    public getTotalLinesHeightForAngular__update(): void {
        
        Promise.resolve(this.getTotalLinesHeightForAngular(
            this.createDomainObserverRegisterFunction('getTotalLinesHeightForAngular__update' + this.computeHash([]), () => this.getTotalLinesHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTotalLinesHeightForAngular__update' + this.computeHash([]), () => this.getTotalLinesHeightForAngular__update())
        )).then(__v => this.getTotalLinesHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTotalLinesHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTotalLinesHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTotalLinesRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getTotalLinesRowGapForAngular__CachedResult: string = undefined;
    public getTotalLinesRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTotalLinesRowGapForAngular__CachedResult === undefined) {
            this.getTotalLinesRowGapForAngular__CachedResult = null;
            this.getTotalLinesRowGapForAngular__update();
        }
        return this.getTotalLinesRowGapForAngular__CachedResult;
    }

    public getTotalLinesRowGapForAngular__update(): void {
        
        Promise.resolve(this.getTotalLinesRowGapForAngular(
            this.createDomainObserverRegisterFunction('getTotalLinesRowGapForAngular__update' + this.computeHash([]), () => this.getTotalLinesRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTotalLinesRowGapForAngular__update' + this.computeHash([]), () => this.getTotalLinesRowGapForAngular__update())
        )).then(__v => this.getTotalLinesRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTotalLinesRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTotalLinesRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExpandLabel(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public toggleMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getExpandButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getExpandLabel(__regObsToStateVar(this.isExpanded(__regObsToDomainObj, __regObsToStateVar), "_expanded"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getExpandButtonLabelForAngular__CachedResult: string = undefined;
    public getExpandButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExpandButtonLabelForAngular__CachedResult === undefined) {
            this.getExpandButtonLabelForAngular__CachedResult = null;
            this.getExpandButtonLabelForAngular__update();
        }
        return this.getExpandButtonLabelForAngular__CachedResult;
    }

    public getExpandButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getExpandButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getExpandButtonLabelForAngular__update' + this.computeHash([]), () => this.getExpandButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExpandButtonLabelForAngular__update' + this.computeHash([]), () => this.getExpandButtonLabelForAngular__update())
        )).then(__v => this.getExpandButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExpandButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExpandButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public expandButtonLeftClick(event_$: void) {
        if (this.toggleMachines() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.toggleMachines());
        }
    }

    public isShown(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public async getSlots(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getMachineResult3Slot(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachine {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: SimMachine = slot;
        return val_$;
    }

    private getMachineResult3SlotForAngular__CachedResult: ManyKeysMap<any, SimMachine> = new ManyKeysMap()
    public getMachineResult3SlotForAngular__ChangeDetection(slot: SimMachine): SimMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineResult3SlotForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getMachineResult3SlotForAngular__CachedResult.set([slot.getGemId()], null);
            this.getMachineResult3SlotForAngular__update(slot);
        }
        return this.getMachineResult3SlotForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getMachineResult3SlotForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getMachineResult3SlotForAngular(slot,
            this.createDomainObserverRegisterFunction('getMachineResult3SlotForAngular__update' + this.computeHash([slot]), () => this.getMachineResult3SlotForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getMachineResult3SlotForAngular__update' + this.computeHash([slot]), () => this.getMachineResult3SlotForAngular__update(slot))
        )).then(__v => this.getMachineResult3SlotForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachineResult3SlotForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachine {
        __regObsToDomainObj(slot);
        return __regObsToDomainObj(this.getMachineResult3Slot(slot, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSlots(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt2IterableForAngular__CachedResult: Array<SimMachine> = undefined;
    public getIt2IterableForAngular__ChangeDetection(): Array<SimMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt2IterableForAngular__CachedResult === undefined) {
            this.getIt2IterableForAngular__CachedResult = null;
            this.getIt2IterableForAngular__update();
        }
        return this.getIt2IterableForAngular__CachedResult;
    }

    public getIt2IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt2IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt2IterableForAngular__update' + this.computeHash([]), () => this.getIt2IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt2IterableForAngular__update' + this.computeHash([]), () => this.getIt2IterableForAngular__update())
        )).then(__v => this.getIt2IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt2IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt2Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMachineListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineListHeightForAngular__CachedResult: string = undefined;
    public getMachineListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineListHeightForAngular__CachedResult === undefined) {
            this.getMachineListHeightForAngular__CachedResult = null;
            this.getMachineListHeightForAngular__update();
        }
        return this.getMachineListHeightForAngular__CachedResult;
    }

    public getMachineListHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineListHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineListHeightForAngular__update' + this.computeHash([]), () => this.getMachineListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineListHeightForAngular__update' + this.computeHash([]), () => this.getMachineListHeightForAngular__update())
        )).then(__v => this.getMachineListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isShown(__regObsToStateVar(this.isExpanded(__regObsToDomainObj, __regObsToStateVar), "_expanded"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard1ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard1ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard1ConditionForAngular__CachedResult === undefined) {
            this.getGuard1ConditionForAngular__CachedResult = null;
            this.getGuard1ConditionForAngular__update();
        }
        return this.getGuard1ConditionForAngular__CachedResult;
    }

    public getGuard1ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard1ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard1ConditionForAngular__update' + this.computeHash([]), () => this.getGuard1ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard1ConditionForAngular__update' + this.computeHash([]), () => this.getGuard1ConditionForAngular__update())
        )).then(__v => this.getGuard1ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard1ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard1Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSideBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSideBoxHeightForAngular__CachedResult: string = undefined;
    public getSideBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSideBoxHeightForAngular__CachedResult === undefined) {
            this.getSideBoxHeightForAngular__CachedResult = null;
            this.getSideBoxHeightForAngular__update();
        }
        return this.getSideBoxHeightForAngular__CachedResult;
    }

    public getSideBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getSideBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getSideBoxHeightForAngular__update' + this.computeHash([]), () => this.getSideBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSideBoxHeightForAngular__update' + this.computeHash([]), () => this.getSideBoxHeightForAngular__update())
        )).then(__v => this.getSideBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSideBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSideBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSideBoxRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getSideBoxRowGapForAngular__CachedResult: string = undefined;
    public getSideBoxRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSideBoxRowGapForAngular__CachedResult === undefined) {
            this.getSideBoxRowGapForAngular__CachedResult = null;
            this.getSideBoxRowGapForAngular__update();
        }
        return this.getSideBoxRowGapForAngular__CachedResult;
    }

    public getSideBoxRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSideBoxRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSideBoxRowGapForAngular__update' + this.computeHash([]), () => this.getSideBoxRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSideBoxRowGapForAngular__update' + this.computeHash([]), () => this.getSideBoxRowGapForAngular__update())
        )).then(__v => this.getSideBoxRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSideBoxRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSideBoxRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt0Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getTotalLabels()));
            for(let index = 0; index < array.length; index++) {
                let label = array[index];
                {
                }
            }
        }
    }

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSlots(this.getRun())));
            for(let index = 0; index < array.length; index++) {
                let slot = array[index];
                {
                }
            }
        }
    }

    async initExpanded() {
        if (!this._expandedSetExternally){
            this.setExpanded(false);
        }
        await this.initIt0Iterable();
        await this.initIt2Iterable();
    }

    async initRun() {
        if (!this._runSetExternally){
            if (this.gui_simulation_ComparisonSide_run_RoutingId != null){
                this.setRunInternal((await DtpsManager.getSimulationSure(this.gui_simulation_ComparisonSide_run_RoutingId)));
            } else {
                this.setRunInternal((await DtpsManager.simulationBuilder()));
            }
        }
        await this.initExpanded();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initRun();
    }

    public destroy() {
    }
}
ComparisonSideTOP["__class"] = "gui.simulation.ComparisonSideTOP";



