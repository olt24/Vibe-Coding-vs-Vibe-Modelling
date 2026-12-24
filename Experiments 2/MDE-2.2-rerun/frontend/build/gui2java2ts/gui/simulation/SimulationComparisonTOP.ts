/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { EmptyDtpsObserver } from 'dtps/EmptyDtpsObserver';
import { Simulation } from 'dtps/Simulation';
import { Simulation_subscribeManagerEvents } from 'dtps/commands/Simulation_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SimulationComparisonTOP extends EmptyDtpsObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SimulationComparisonTOP.nextId++;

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
            let hash: number = SimulationComparisonTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.SimulationComparison" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.SimulationComparison" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _simulations: Array<Simulation>;

    _simulationsSetExternally: boolean;

    public constructor() {
        super();
        if (this._simulations === undefined) { this._simulations = null; }
        this._simulationsSetExternally = false;
    }

    public getSimulations(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Simulation> {
        return this._simulations;
    }

    private getSimulationsForAngular__CachedResult: Array<Simulation> = undefined;
    public getSimulationsForAngular__ChangeDetection(): Array<Simulation> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationsForAngular__CachedResult === undefined) {
            this.getSimulationsForAngular__CachedResult = null;
            this.getSimulationsForAngular__update();
        }
        return this.getSimulationsForAngular__CachedResult;
    }

    public getSimulationsForAngular__update(): void {
        
        Promise.resolve(this.getSimulationsForAngular(
            this.createDomainObserverRegisterFunction('getSimulationsForAngular__update' + this.computeHash([]), () => this.getSimulationsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationsForAngular__update' + this.computeHash([]), () => this.getSimulationsForAngular__update())
        )).then(__v => this.getSimulationsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSimulationsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))));
    }

    public notifySimulationsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simulations", "gui.simulation.SimulationComparison" + this.uniqueIdentifier);
        this.getSimulationsForAngular__update();
    }

    public setSimulations(val: Array<Simulation>) {
        this._simulationsSetExternally = true;
        this._simulations = val;
        this.notifySimulationsObservers();
    }

    setSimulationsInternal(val: Array<Simulation>) {
        this._simulations = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getViewHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation comparison";
        return val_$;
    }

    private getViewHeadingValueForAngular__CachedResult: string = undefined;
    public getViewHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getViewHeadingValueForAngular__CachedResult === undefined) {
            this.getViewHeadingValueForAngular__CachedResult = null;
            this.getViewHeadingValueForAngular__update();
        }
        return this.getViewHeadingValueForAngular__CachedResult;
    }

    public getViewHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getViewHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getViewHeadingValueForAngular__update' + this.computeHash([]), () => this.getViewHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getViewHeadingValueForAngular__update' + this.computeHash([]), () => this.getViewHeadingValueForAngular__update())
        )).then(__v => this.getViewHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getViewHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getViewHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getViewHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getViewHeadingHeightForAngular__CachedResult: string = undefined;
    public getViewHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getViewHeadingHeightForAngular__CachedResult === undefined) {
            this.getViewHeadingHeightForAngular__CachedResult = null;
            this.getViewHeadingHeightForAngular__update();
        }
        return this.getViewHeadingHeightForAngular__CachedResult;
    }

    public getViewHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getViewHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getViewHeadingHeightForAngular__update' + this.computeHash([]), () => this.getViewHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getViewHeadingHeightForAngular__update' + this.computeHash([]), () => this.getViewHeadingHeightForAngular__update())
        )).then(__v => this.getViewHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getViewHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getViewHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async current(val_$_$0: Array<Simulation>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return null;
    }

    public async getBoardSimulations(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        const val_$: Array<Simulation> = (await GemListUtil.toArraySync(await this.current((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getBoardSimulationsForAngular__CachedResult: Array<Simulation> = undefined;
    public getBoardSimulationsForAngular__ChangeDetection(): Array<Simulation> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoardSimulationsForAngular__CachedResult === undefined) {
            this.getBoardSimulationsForAngular__CachedResult = null;
            this.getBoardSimulationsForAngular__update();
        }
        return this.getBoardSimulationsForAngular__CachedResult;
    }

    public getBoardSimulationsForAngular__update(): void {
        
        Promise.resolve(this.getBoardSimulationsForAngular(
            this.createDomainObserverRegisterFunction('getBoardSimulationsForAngular__update' + this.computeHash([]), () => this.getBoardSimulationsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBoardSimulationsForAngular__update' + this.computeHash([]), () => this.getBoardSimulationsForAngular__update())
        )).then(__v => this.getBoardSimulationsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getBoardSimulationsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getBoardSimulations(__regObsToDomainObj, __regObsToStateVar)))));
    }

    async initSimulations() {
        if (!this._simulationsSetExternally){
            this.setSimulationsInternal((await GemListUtil.toArraySync((await DtpsManager.getSimulationList()))));
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await DtpsManager.addObserver(this);
        await CommandManager.executeCommand<any>(new Simulation_subscribeManagerEvents());
        await this.initSimulations();
    }

    public async destroy() {
        await DtpsManager.removeObserver(this);
    }

    public async notifySimulationDeleted(gemId_$: number) {
        this.notifySimulationsObservers();
    }

    public async notifySimulationAdded(val_$: Simulation) {
        this.notifySimulationsObservers();
    }
}
SimulationComparisonTOP["__class"] = "gui.simulation.SimulationComparisonTOP";
SimulationComparisonTOP["__interfaces"] = ["dtps.DtpsObserver"];




