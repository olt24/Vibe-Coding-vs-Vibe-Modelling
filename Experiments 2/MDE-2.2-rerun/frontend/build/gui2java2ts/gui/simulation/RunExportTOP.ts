/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { SimConfig } from 'dtps/SimConfig';
import { Simulation } from 'dtps/Simulation';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunExportTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunExportTOP.nextId++;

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
            let hash: number = RunExportTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.RunExport" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.RunExport" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _run: Simulation;

    _runSetExternally: boolean;

    public gui_simulation_RunExport_run_RoutingId: number;

    /*private*/ _config: SimConfig;

    _configSetExternally: boolean;

    public gui_simulation_RunExport_config_RoutingId: number;

    public constructor() {
        if (this._run === undefined) { this._run = null; }
        this._runSetExternally = false;
        if (this.gui_simulation_RunExport_run_RoutingId === undefined) { this.gui_simulation_RunExport_run_RoutingId = null; }
        if (this._config === undefined) { this._config = null; }
        this._configSetExternally = false;
        if (this.gui_simulation_RunExport_config_RoutingId === undefined) { this.gui_simulation_RunExport_config_RoutingId = null; }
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
        
        ComponentObserverManager.callStateVariableObserver("_run", "gui.simulation.RunExport" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_config", "gui.simulation.RunExport" + this.uniqueIdentifier);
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

    public fileNameOf(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public exportText(val_$_$0: Simulation, val_$_$1: SimConfig, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        __regObsToDomainObj(val_$_$1);
        return null;
    }

    public getDownloadFileName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.fileNameOf(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDownloadFileNameForAngular__CachedResult: string = undefined;
    public getDownloadFileNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDownloadFileNameForAngular__CachedResult === undefined) {
            this.getDownloadFileNameForAngular__CachedResult = null;
            this.getDownloadFileNameForAngular__update();
        }
        return this.getDownloadFileNameForAngular__CachedResult;
    }

    public getDownloadFileNameForAngular__update(): void {
        
        Promise.resolve(this.getDownloadFileNameForAngular(
            this.createDomainObserverRegisterFunction('getDownloadFileNameForAngular__update' + this.computeHash([]), () => this.getDownloadFileNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDownloadFileNameForAngular__update' + this.computeHash([]), () => this.getDownloadFileNameForAngular__update())
        )).then(__v => this.getDownloadFileNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDownloadFileNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDownloadFileName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDownloadContent(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.exportText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDownloadContentForAngular__CachedResult: string = undefined;
    public getDownloadContentForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDownloadContentForAngular__CachedResult === undefined) {
            this.getDownloadContentForAngular__CachedResult = null;
            this.getDownloadContentForAngular__update();
        }
        return this.getDownloadContentForAngular__CachedResult;
    }

    public getDownloadContentForAngular__update(): void {
        
        Promise.resolve(this.getDownloadContentForAngular(
            this.createDomainObserverRegisterFunction('getDownloadContentForAngular__update' + this.computeHash([]), () => this.getDownloadContentForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDownloadContentForAngular__update' + this.computeHash([]), () => this.getDownloadContentForAngular__update())
        )).then(__v => this.getDownloadContentForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDownloadContentForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDownloadContent(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDownloadLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Export configuration";
        return val_$;
    }

    private getDownloadLabelForAngular__CachedResult: string = undefined;
    public getDownloadLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDownloadLabelForAngular__CachedResult === undefined) {
            this.getDownloadLabelForAngular__CachedResult = null;
            this.getDownloadLabelForAngular__update();
        }
        return this.getDownloadLabelForAngular__CachedResult;
    }

    public getDownloadLabelForAngular__update(): void {
        
        Promise.resolve(this.getDownloadLabelForAngular(
            this.createDomainObserverRegisterFunction('getDownloadLabelForAngular__update' + this.computeHash([]), () => this.getDownloadLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDownloadLabelForAngular__update' + this.computeHash([]), () => this.getDownloadLabelForAngular__update())
        )).then(__v => this.getDownloadLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDownloadLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDownloadLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExportColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getExportColumnHeightForAngular__CachedResult: string = undefined;
    public getExportColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportColumnHeightForAngular__CachedResult === undefined) {
            this.getExportColumnHeightForAngular__CachedResult = null;
            this.getExportColumnHeightForAngular__update();
        }
        return this.getExportColumnHeightForAngular__CachedResult;
    }

    public getExportColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getExportColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getExportColumnHeightForAngular__update' + this.computeHash([]), () => this.getExportColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportColumnHeightForAngular__update' + this.computeHash([]), () => this.getExportColumnHeightForAngular__update())
        )).then(__v => this.getExportColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExportColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initConfig() {
        if (!this._configSetExternally){
            if (this.gui_simulation_RunExport_config_RoutingId != null){
                this.setConfigInternal((await DtpsManager.getSimConfigSure(this.gui_simulation_RunExport_config_RoutingId)));
            } else {
                this.setConfigInternal((await DtpsManager.simConfigBuilder()));
            }
        }
    }

    async initRun() {
        if (!this._runSetExternally){
            if (this.gui_simulation_RunExport_run_RoutingId != null){
                this.setRunInternal((await DtpsManager.getSimulationSure(this.gui_simulation_RunExport_run_RoutingId)));
            } else {
                this.setRunInternal((await DtpsManager.simulationBuilder()));
            }
        }
        await this.initConfig();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initRun();
    }

    public destroy() {
    }
}
RunExportTOP["__class"] = "gui.simulation.RunExportTOP";



