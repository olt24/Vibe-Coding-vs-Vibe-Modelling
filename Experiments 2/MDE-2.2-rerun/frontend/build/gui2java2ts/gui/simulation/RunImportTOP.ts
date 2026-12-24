/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunImportTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunImportTOP.nextId++;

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
            let hash: number = RunImportTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.RunImport" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.RunImport" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _problem: string;

    _problemSetExternally: boolean;

    public constructor() {
        if (this._problem === undefined) { this._problem = null; }
        this._problemSetExternally = false;
    }

    public getProblem(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._problem;
    }

    private getProblemForAngular__CachedResult: string = undefined;
    public getProblemForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemForAngular__CachedResult === undefined) {
            this.getProblemForAngular__CachedResult = null;
            this.getProblemForAngular__update();
        }
        return this.getProblemForAngular__CachedResult;
    }

    public getProblemForAngular__update(): void {
        
        Promise.resolve(this.getProblemForAngular(
            this.createDomainObserverRegisterFunction('getProblemForAngular__update' + this.computeHash([]), () => this.getProblemForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProblemForAngular__update' + this.computeHash([]), () => this.getProblemForAngular__update())
        )).then(__v => this.getProblemForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProblemForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getProblem(__regObsToDomainObj, __regObsToStateVar), "_problem");
    }

    public notifyProblemObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_problem", "gui.simulation.RunImport" + this.uniqueIdentifier);
        this.getProblemForAngular__update();
    }

    public setProblem(val: string) {
        this._problemSetExternally = true;
        this._problem = val;
        this.notifyProblemObservers();
    }

    setProblemInternal(val: string) {
        this._problem = val;
    }

    public async importText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: string) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public async uploadFileRead(event_$: string) {
        if (await this.importText() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.importText()));
        }
    }

    public hasProblem(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getImportProblemValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getProblem(__regObsToDomainObj, __regObsToStateVar), "_problem");
        return val_$;
    }

    private getImportProblemValueForAngular__CachedResult: string = undefined;
    public getImportProblemValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getImportProblemValueForAngular__CachedResult === undefined) {
            this.getImportProblemValueForAngular__CachedResult = null;
            this.getImportProblemValueForAngular__update();
        }
        return this.getImportProblemValueForAngular__CachedResult;
    }

    public getImportProblemValueForAngular__update(): void {
        
        Promise.resolve(this.getImportProblemValueForAngular(
            this.createDomainObserverRegisterFunction('getImportProblemValueForAngular__update' + this.computeHash([]), () => this.getImportProblemValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getImportProblemValueForAngular__update' + this.computeHash([]), () => this.getImportProblemValueForAngular__update())
        )).then(__v => this.getImportProblemValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getImportProblemValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getImportProblemValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getImportProblemHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getImportProblemHeightForAngular__CachedResult: string = undefined;
    public getImportProblemHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getImportProblemHeightForAngular__CachedResult === undefined) {
            this.getImportProblemHeightForAngular__CachedResult = null;
            this.getImportProblemHeightForAngular__update();
        }
        return this.getImportProblemHeightForAngular__CachedResult;
    }

    public getImportProblemHeightForAngular__update(): void {
        
        Promise.resolve(this.getImportProblemHeightForAngular(
            this.createDomainObserverRegisterFunction('getImportProblemHeightForAngular__update' + this.computeHash([]), () => this.getImportProblemHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getImportProblemHeightForAngular__update' + this.computeHash([]), () => this.getImportProblemHeightForAngular__update())
        )).then(__v => this.getImportProblemHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getImportProblemHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getImportProblemHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasProblem(__regObsToStateVar(this.getProblem(__regObsToDomainObj, __regObsToStateVar), "_problem"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard0ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard0ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard0ConditionForAngular__CachedResult === undefined) {
            this.getGuard0ConditionForAngular__CachedResult = null;
            this.getGuard0ConditionForAngular__update();
        }
        return this.getGuard0ConditionForAngular__CachedResult;
    }

    public getGuard0ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard0ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard0ConditionForAngular__update' + this.computeHash([]), () => this.getGuard0ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard0ConditionForAngular__update' + this.computeHash([]), () => this.getGuard0ConditionForAngular__update())
        )).then(__v => this.getGuard0ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard0ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard0Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getImportColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "6px";
        return val_$;
    }

    private getImportColumnRowGapForAngular__CachedResult: string = undefined;
    public getImportColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getImportColumnRowGapForAngular__CachedResult === undefined) {
            this.getImportColumnRowGapForAngular__CachedResult = null;
            this.getImportColumnRowGapForAngular__update();
        }
        return this.getImportColumnRowGapForAngular__CachedResult;
    }

    public getImportColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getImportColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getImportColumnRowGapForAngular__update' + this.computeHash([]), () => this.getImportColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getImportColumnRowGapForAngular__update' + this.computeHash([]), () => this.getImportColumnRowGapForAngular__update())
        )).then(__v => this.getImportColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getImportColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getImportColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getImportColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getImportColumnHeightForAngular__CachedResult: string = undefined;
    public getImportColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getImportColumnHeightForAngular__CachedResult === undefined) {
            this.getImportColumnHeightForAngular__CachedResult = null;
            this.getImportColumnHeightForAngular__update();
        }
        return this.getImportColumnHeightForAngular__CachedResult;
    }

    public getImportColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getImportColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getImportColumnHeightForAngular__update' + this.computeHash([]), () => this.getImportColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getImportColumnHeightForAngular__update' + this.computeHash([]), () => this.getImportColumnHeightForAngular__update())
        )).then(__v => this.getImportColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getImportColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getImportColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initProblem() {
        if (!this._problemSetExternally){
            this.setProblem("");
        }
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initProblem();
    }

    public destroy() {
    }
}
RunImportTOP["__class"] = "gui.simulation.RunImportTOP";



