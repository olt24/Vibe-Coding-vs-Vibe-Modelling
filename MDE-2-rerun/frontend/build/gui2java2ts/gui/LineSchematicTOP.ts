/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { MachineState } from 'ftdt/MachineState';
import { SimPackage } from 'ftdt/SimPackage';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class LineSchematicTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = LineSchematicTOP.nextId++;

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
            let hash: number = LineSchematicTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.LineSchematic" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.LineSchematic" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _sortingLine01State: MachineState;

    _sortingLine01StateSetExternally: boolean;

    /*private*/ _vacuumGripper02State: MachineState;

    _vacuumGripper02StateSetExternally: boolean;

    /*private*/ _conveyorBelt01State: MachineState;

    _conveyorBelt01StateSetExternally: boolean;

    /*private*/ _vacuumGripper01State: MachineState;

    _vacuumGripper01StateSetExternally: boolean;

    /*private*/ _multiProcessing01State: MachineState;

    _multiProcessing01StateSetExternally: boolean;

    /*private*/ _highBay01State: MachineState;

    _highBay01StateSetExternally: boolean;

    /*private*/ _packages: Array<SimPackage>;

    _packagesSetExternally: boolean;

    lineGridX_0: Array<string>;

    lineGridY_1: Array<string>;

    gemGridCell0A_2: Array<number>;

    gemGridCell1A_3: Array<number>;

    gemGridCell2A_4: Array<number>;

    gemGridCell3A_5: Array<number>;

    gemGridCell4A_6: Array<number>;

    gemGridCell5A_7: Array<number>;

    gemGridCell6A_8: Array<number>;

    gemGridCell7A_9: Array<number>;

    gemGridCell8A_10: Array<number>;

    gemGridCell9A_11: Array<number>;

    gemGridCell9B_12: Array<number>;

    gemGridCell10A_13: Array<number>;

    public constructor() {
        if (this._sortingLine01State === undefined) { this._sortingLine01State = null; }
        this._sortingLine01StateSetExternally = false;
        if (this._vacuumGripper02State === undefined) { this._vacuumGripper02State = null; }
        this._vacuumGripper02StateSetExternally = false;
        if (this._conveyorBelt01State === undefined) { this._conveyorBelt01State = null; }
        this._conveyorBelt01StateSetExternally = false;
        if (this._vacuumGripper01State === undefined) { this._vacuumGripper01State = null; }
        this._vacuumGripper01StateSetExternally = false;
        if (this._multiProcessing01State === undefined) { this._multiProcessing01State = null; }
        this._multiProcessing01StateSetExternally = false;
        if (this._highBay01State === undefined) { this._highBay01State = null; }
        this._highBay01StateSetExternally = false;
        if (this._packages === undefined) { this._packages = null; }
        this._packagesSetExternally = false;
        if (this.lineGridX_0 === undefined) { this.lineGridX_0 = null; }
        if (this.lineGridY_1 === undefined) { this.lineGridY_1 = null; }
        if (this.gemGridCell0A_2 === undefined) { this.gemGridCell0A_2 = null; }
        if (this.gemGridCell1A_3 === undefined) { this.gemGridCell1A_3 = null; }
        if (this.gemGridCell2A_4 === undefined) { this.gemGridCell2A_4 = null; }
        if (this.gemGridCell3A_5 === undefined) { this.gemGridCell3A_5 = null; }
        if (this.gemGridCell4A_6 === undefined) { this.gemGridCell4A_6 = null; }
        if (this.gemGridCell5A_7 === undefined) { this.gemGridCell5A_7 = null; }
        if (this.gemGridCell6A_8 === undefined) { this.gemGridCell6A_8 = null; }
        if (this.gemGridCell7A_9 === undefined) { this.gemGridCell7A_9 = null; }
        if (this.gemGridCell8A_10 === undefined) { this.gemGridCell8A_10 = null; }
        if (this.gemGridCell9A_11 === undefined) { this.gemGridCell9A_11 = null; }
        if (this.gemGridCell9B_12 === undefined) { this.gemGridCell9B_12 = null; }
        if (this.gemGridCell10A_13 === undefined) { this.gemGridCell10A_13 = null; }
    }

    public getSortingLine01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._sortingLine01State;
    }

    private getSortingLine01StateForAngular__CachedResult: MachineState = undefined;
    public getSortingLine01StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLine01StateForAngular__CachedResult === undefined) {
            this.getSortingLine01StateForAngular__CachedResult = null;
            this.getSortingLine01StateForAngular__update();
        }
        return this.getSortingLine01StateForAngular__CachedResult;
    }

    public getSortingLine01StateForAngular__update(): void {
        
        Promise.resolve(this.getSortingLine01StateForAngular(
            this.createDomainObserverRegisterFunction('getSortingLine01StateForAngular__update' + this.computeHash([]), () => this.getSortingLine01StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLine01StateForAngular__update' + this.computeHash([]), () => this.getSortingLine01StateForAngular__update())
        )).then(__v => this.getSortingLine01StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLine01StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getSortingLine01State(__regObsToDomainObj, __regObsToStateVar), "_sortingLine01State");
    }

    public notifySortingLine01StateObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_sortingLine01State", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getSortingLine01StateForAngular__update();
    }

    public setSortingLine01State(val: MachineState) {
        this._sortingLine01StateSetExternally = true;
        this._sortingLine01State = val;
        this.notifySortingLine01StateObservers();
    }

    setSortingLine01StateInternal(val: MachineState) {
        this._sortingLine01State = val;
    }

    public getVacuumGripper02State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._vacuumGripper02State;
    }

    private getVacuumGripper02StateForAngular__CachedResult: MachineState = undefined;
    public getVacuumGripper02StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper02StateForAngular__CachedResult === undefined) {
            this.getVacuumGripper02StateForAngular__CachedResult = null;
            this.getVacuumGripper02StateForAngular__update();
        }
        return this.getVacuumGripper02StateForAngular__CachedResult;
    }

    public getVacuumGripper02StateForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper02StateForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper02StateForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper02StateForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02StateForAngular__update())
        )).then(__v => this.getVacuumGripper02StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper02StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getVacuumGripper02State(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper02State");
    }

    public notifyVacuumGripper02StateObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripper02State", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getVacuumGripper02StateForAngular__update();
    }

    public setVacuumGripper02State(val: MachineState) {
        this._vacuumGripper02StateSetExternally = true;
        this._vacuumGripper02State = val;
        this.notifyVacuumGripper02StateObservers();
    }

    setVacuumGripper02StateInternal(val: MachineState) {
        this._vacuumGripper02State = val;
    }

    public getConveyorBelt01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._conveyorBelt01State;
    }

    private getConveyorBelt01StateForAngular__CachedResult: MachineState = undefined;
    public getConveyorBelt01StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBelt01StateForAngular__CachedResult === undefined) {
            this.getConveyorBelt01StateForAngular__CachedResult = null;
            this.getConveyorBelt01StateForAngular__update();
        }
        return this.getConveyorBelt01StateForAngular__CachedResult;
    }

    public getConveyorBelt01StateForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBelt01StateForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBelt01StateForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBelt01StateForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01StateForAngular__update())
        )).then(__v => this.getConveyorBelt01StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBelt01StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getConveyorBelt01State(__regObsToDomainObj, __regObsToStateVar), "_conveyorBelt01State");
    }

    public notifyConveyorBelt01StateObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_conveyorBelt01State", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getConveyorBelt01StateForAngular__update();
    }

    public setConveyorBelt01State(val: MachineState) {
        this._conveyorBelt01StateSetExternally = true;
        this._conveyorBelt01State = val;
        this.notifyConveyorBelt01StateObservers();
    }

    setConveyorBelt01StateInternal(val: MachineState) {
        this._conveyorBelt01State = val;
    }

    public getVacuumGripper01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._vacuumGripper01State;
    }

    private getVacuumGripper01StateForAngular__CachedResult: MachineState = undefined;
    public getVacuumGripper01StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper01StateForAngular__CachedResult === undefined) {
            this.getVacuumGripper01StateForAngular__CachedResult = null;
            this.getVacuumGripper01StateForAngular__update();
        }
        return this.getVacuumGripper01StateForAngular__CachedResult;
    }

    public getVacuumGripper01StateForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper01StateForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper01StateForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper01StateForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01StateForAngular__update())
        )).then(__v => this.getVacuumGripper01StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper01StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getVacuumGripper01State(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper01State");
    }

    public notifyVacuumGripper01StateObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripper01State", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getVacuumGripper01StateForAngular__update();
    }

    public setVacuumGripper01State(val: MachineState) {
        this._vacuumGripper01StateSetExternally = true;
        this._vacuumGripper01State = val;
        this.notifyVacuumGripper01StateObservers();
    }

    setVacuumGripper01StateInternal(val: MachineState) {
        this._vacuumGripper01State = val;
    }

    public getMultiProcessing01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._multiProcessing01State;
    }

    private getMultiProcessing01StateForAngular__CachedResult: MachineState = undefined;
    public getMultiProcessing01StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessing01StateForAngular__CachedResult === undefined) {
            this.getMultiProcessing01StateForAngular__CachedResult = null;
            this.getMultiProcessing01StateForAngular__update();
        }
        return this.getMultiProcessing01StateForAngular__CachedResult;
    }

    public getMultiProcessing01StateForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessing01StateForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessing01StateForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessing01StateForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01StateForAngular__update())
        )).then(__v => this.getMultiProcessing01StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessing01StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getMultiProcessing01State(__regObsToDomainObj, __regObsToStateVar), "_multiProcessing01State");
    }

    public notifyMultiProcessing01StateObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_multiProcessing01State", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getMultiProcessing01StateForAngular__update();
    }

    public setMultiProcessing01State(val: MachineState) {
        this._multiProcessing01StateSetExternally = true;
        this._multiProcessing01State = val;
        this.notifyMultiProcessing01StateObservers();
    }

    setMultiProcessing01StateInternal(val: MachineState) {
        this._multiProcessing01State = val;
    }

    public getHighBay01State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._highBay01State;
    }

    private getHighBay01StateForAngular__CachedResult: MachineState = undefined;
    public getHighBay01StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBay01StateForAngular__CachedResult === undefined) {
            this.getHighBay01StateForAngular__CachedResult = null;
            this.getHighBay01StateForAngular__update();
        }
        return this.getHighBay01StateForAngular__CachedResult;
    }

    public getHighBay01StateForAngular__update(): void {
        
        Promise.resolve(this.getHighBay01StateForAngular(
            this.createDomainObserverRegisterFunction('getHighBay01StateForAngular__update' + this.computeHash([]), () => this.getHighBay01StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBay01StateForAngular__update' + this.computeHash([]), () => this.getHighBay01StateForAngular__update())
        )).then(__v => this.getHighBay01StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBay01StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getHighBay01State(__regObsToDomainObj, __regObsToStateVar), "_highBay01State");
    }

    public notifyHighBay01StateObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_highBay01State", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getHighBay01StateForAngular__update();
    }

    public setHighBay01State(val: MachineState) {
        this._highBay01StateSetExternally = true;
        this._highBay01State = val;
        this.notifyHighBay01StateObservers();
    }

    setHighBay01StateInternal(val: MachineState) {
        this._highBay01State = val;
    }

    public getPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimPackage> {
        return this._packages;
    }

    private getPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackagesForAngular__CachedResult === undefined) {
            this.getPackagesForAngular__CachedResult = null;
            this.getPackagesForAngular__update();
        }
        return this.getPackagesForAngular__CachedResult;
    }

    public getPackagesForAngular__update(): void {
        
        Promise.resolve(this.getPackagesForAngular(
            this.createDomainObserverRegisterFunction('getPackagesForAngular__update' + this.computeHash([]), () => this.getPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackagesForAngular__update' + this.computeHash([]), () => this.getPackagesForAngular__update())
        )).then(__v => this.getPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getPackages(__regObsToDomainObj, __regObsToStateVar)), "_packages"))));
    }

    public notifyPackagesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_packages", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getPackagesForAngular__update();
    }

    public setPackages(val: Array<SimPackage>) {
        this._packagesSetExternally = true;
        this._packages = val;
        this.notifyPackagesObservers();
    }

    setPackagesInternal(val: Array<SimPackage>) {
        this._packages = val;
    }

    public getLineGridX_0(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.lineGridX_0;
    }

    private getLineGridX_0ForAngular__CachedResult: Array<string> = undefined;
    public getLineGridX_0ForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridX_0ForAngular__CachedResult === undefined) {
            this.getLineGridX_0ForAngular__CachedResult = null;
            this.getLineGridX_0ForAngular__update();
        }
        return this.getLineGridX_0ForAngular__CachedResult;
    }

    public getLineGridX_0ForAngular__update(): void {
        
        Promise.resolve(this.getLineGridX_0ForAngular(
            this.createDomainObserverRegisterFunction('getLineGridX_0ForAngular__update' + this.computeHash([]), () => this.getLineGridX_0ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridX_0ForAngular__update' + this.computeHash([]), () => this.getLineGridX_0ForAngular__update())
        )).then(__v => this.getLineGridX_0ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineGridX_0ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getLineGridX_0(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLineGridY_1(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.lineGridY_1;
    }

    private getLineGridY_1ForAngular__CachedResult: Array<string> = undefined;
    public getLineGridY_1ForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridY_1ForAngular__CachedResult === undefined) {
            this.getLineGridY_1ForAngular__CachedResult = null;
            this.getLineGridY_1ForAngular__update();
        }
        return this.getLineGridY_1ForAngular__CachedResult;
    }

    public getLineGridY_1ForAngular__update(): void {
        
        Promise.resolve(this.getLineGridY_1ForAngular(
            this.createDomainObserverRegisterFunction('getLineGridY_1ForAngular__update' + this.computeHash([]), () => this.getLineGridY_1ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridY_1ForAngular__update' + this.computeHash([]), () => this.getLineGridY_1ForAngular__update())
        )).then(__v => this.getLineGridY_1ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineGridY_1ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getLineGridY_1(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell0A_2(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell0A_2;
    }

    private getGemGridCell0A_2ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell0A_2ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell0A_2ForAngular__CachedResult === undefined) {
            this.getGemGridCell0A_2ForAngular__CachedResult = null;
            this.getGemGridCell0A_2ForAngular__update();
        }
        return this.getGemGridCell0A_2ForAngular__CachedResult;
    }

    public getGemGridCell0A_2ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell0A_2ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell0A_2ForAngular__update' + this.computeHash([]), () => this.getGemGridCell0A_2ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell0A_2ForAngular__update' + this.computeHash([]), () => this.getGemGridCell0A_2ForAngular__update())
        )).then(__v => this.getGemGridCell0A_2ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell0A_2ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell0A_2(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSortingLine01BoxMachineName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "SortingLine01";
        return val_$;
    }

    private getSortingLine01BoxMachineNameForAngular__CachedResult: string = undefined;
    public getSortingLine01BoxMachineNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLine01BoxMachineNameForAngular__CachedResult === undefined) {
            this.getSortingLine01BoxMachineNameForAngular__CachedResult = null;
            this.getSortingLine01BoxMachineNameForAngular__update();
        }
        return this.getSortingLine01BoxMachineNameForAngular__CachedResult;
    }

    public getSortingLine01BoxMachineNameForAngular__update(): void {
        
        Promise.resolve(this.getSortingLine01BoxMachineNameForAngular(
            this.createDomainObserverRegisterFunction('getSortingLine01BoxMachineNameForAngular__update' + this.computeHash([]), () => this.getSortingLine01BoxMachineNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLine01BoxMachineNameForAngular__update' + this.computeHash([]), () => this.getSortingLine01BoxMachineNameForAngular__update())
        )).then(__v => this.getSortingLine01BoxMachineNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLine01BoxMachineNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLine01BoxMachineName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLine01BoxState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false){
            return null;
        }
        const val_$: MachineState = __regObsToStateVar(this.getSortingLine01State(__regObsToDomainObj, __regObsToStateVar), "_sortingLine01State");
        return val_$;
    }

    private getSortingLine01BoxStateForAngular__CachedResult: MachineState = undefined;
    public getSortingLine01BoxStateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLine01BoxStateForAngular__CachedResult === undefined) {
            this.getSortingLine01BoxStateForAngular__CachedResult = null;
            this.getSortingLine01BoxStateForAngular__update();
        }
        return this.getSortingLine01BoxStateForAngular__CachedResult;
    }

    public getSortingLine01BoxStateForAngular__update(): void {
        
        Promise.resolve(this.getSortingLine01BoxStateForAngular(
            this.createDomainObserverRegisterFunction('getSortingLine01BoxStateForAngular__update' + this.computeHash([]), () => this.getSortingLine01BoxStateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLine01BoxStateForAngular__update' + this.computeHash([]), () => this.getSortingLine01BoxStateForAngular__update())
        )).then(__v => this.getSortingLine01BoxStateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLine01BoxStateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getSortingLine01BoxState(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSortingLine01BoxPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        const val_$: Array<SimPackage> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getPackages(__regObsToDomainObj, __regObsToStateVar), "_packages")));
        return val_$;
    }

    private getSortingLine01BoxPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getSortingLine01BoxPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLine01BoxPackagesForAngular__CachedResult === undefined) {
            this.getSortingLine01BoxPackagesForAngular__CachedResult = null;
            this.getSortingLine01BoxPackagesForAngular__update();
        }
        return this.getSortingLine01BoxPackagesForAngular__CachedResult;
    }

    public getSortingLine01BoxPackagesForAngular__update(): void {
        
        Promise.resolve(this.getSortingLine01BoxPackagesForAngular(
            this.createDomainObserverRegisterFunction('getSortingLine01BoxPackagesForAngular__update' + this.computeHash([]), () => this.getSortingLine01BoxPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLine01BoxPackagesForAngular__update' + this.computeHash([]), () => this.getSortingLine01BoxPackagesForAngular__update())
        )).then(__v => this.getSortingLine01BoxPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSortingLine01BoxPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSortingLine01BoxPackages(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getGemGridCell0A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell0A_2(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell0AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell0AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell0AForAngular__CachedResult === undefined) {
            this.getGemGridCell0AForAngular__CachedResult = null;
            this.getGemGridCell0AForAngular__update();
        }
        return this.getGemGridCell0AForAngular__CachedResult;
    }

    public getGemGridCell0AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell0AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell0AForAngular__update' + this.computeHash([]), () => this.getGemGridCell0AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell0AForAngular__update' + this.computeHash([]), () => this.getGemGridCell0AForAngular__update())
        )).then(__v => this.getGemGridCell0AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell0AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell0A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell1A_3(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell1A_3;
    }

    private getGemGridCell1A_3ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell1A_3ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell1A_3ForAngular__CachedResult === undefined) {
            this.getGemGridCell1A_3ForAngular__CachedResult = null;
            this.getGemGridCell1A_3ForAngular__update();
        }
        return this.getGemGridCell1A_3ForAngular__CachedResult;
    }

    public getGemGridCell1A_3ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell1A_3ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell1A_3ForAngular__update' + this.computeHash([]), () => this.getGemGridCell1A_3ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell1A_3ForAngular__update' + this.computeHash([]), () => this.getGemGridCell1A_3ForAngular__update())
        )).then(__v => this.getGemGridCell1A_3ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell1A_3ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell1A_3(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEdgeE1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "\u2193";
        return val_$;
    }

    private getEdgeE1ValueForAngular__CachedResult: string = undefined;
    public getEdgeE1ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEdgeE1ValueForAngular__CachedResult === undefined) {
            this.getEdgeE1ValueForAngular__CachedResult = null;
            this.getEdgeE1ValueForAngular__update();
        }
        return this.getEdgeE1ValueForAngular__CachedResult;
    }

    public getEdgeE1ValueForAngular__update(): void {
        
        Promise.resolve(this.getEdgeE1ValueForAngular(
            this.createDomainObserverRegisterFunction('getEdgeE1ValueForAngular__update' + this.computeHash([]), () => this.getEdgeE1ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEdgeE1ValueForAngular__update' + this.computeHash([]), () => this.getEdgeE1ValueForAngular__update())
        )).then(__v => this.getEdgeE1ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEdgeE1ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEdgeE1Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell1A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell1A_3(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell1AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell1AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell1AForAngular__CachedResult === undefined) {
            this.getGemGridCell1AForAngular__CachedResult = null;
            this.getGemGridCell1AForAngular__update();
        }
        return this.getGemGridCell1AForAngular__CachedResult;
    }

    public getGemGridCell1AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell1AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell1AForAngular__update' + this.computeHash([]), () => this.getGemGridCell1AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell1AForAngular__update' + this.computeHash([]), () => this.getGemGridCell1AForAngular__update())
        )).then(__v => this.getGemGridCell1AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell1AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell1A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell2A_4(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell2A_4;
    }

    private getGemGridCell2A_4ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell2A_4ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell2A_4ForAngular__CachedResult === undefined) {
            this.getGemGridCell2A_4ForAngular__CachedResult = null;
            this.getGemGridCell2A_4ForAngular__update();
        }
        return this.getGemGridCell2A_4ForAngular__CachedResult;
    }

    public getGemGridCell2A_4ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell2A_4ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell2A_4ForAngular__update' + this.computeHash([]), () => this.getGemGridCell2A_4ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell2A_4ForAngular__update' + this.computeHash([]), () => this.getGemGridCell2A_4ForAngular__update())
        )).then(__v => this.getGemGridCell2A_4ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell2A_4ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell2A_4(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getVacuumGripper02BoxMachineName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "VacuumGripper02";
        return val_$;
    }

    private getVacuumGripper02BoxMachineNameForAngular__CachedResult: string = undefined;
    public getVacuumGripper02BoxMachineNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper02BoxMachineNameForAngular__CachedResult === undefined) {
            this.getVacuumGripper02BoxMachineNameForAngular__CachedResult = null;
            this.getVacuumGripper02BoxMachineNameForAngular__update();
        }
        return this.getVacuumGripper02BoxMachineNameForAngular__CachedResult;
    }

    public getVacuumGripper02BoxMachineNameForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper02BoxMachineNameForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper02BoxMachineNameForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02BoxMachineNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper02BoxMachineNameForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02BoxMachineNameForAngular__update())
        )).then(__v => this.getVacuumGripper02BoxMachineNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper02BoxMachineNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper02BoxMachineName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper02BoxState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false){
            return null;
        }
        const val_$: MachineState = __regObsToStateVar(this.getVacuumGripper02State(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper02State");
        return val_$;
    }

    private getVacuumGripper02BoxStateForAngular__CachedResult: MachineState = undefined;
    public getVacuumGripper02BoxStateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper02BoxStateForAngular__CachedResult === undefined) {
            this.getVacuumGripper02BoxStateForAngular__CachedResult = null;
            this.getVacuumGripper02BoxStateForAngular__update();
        }
        return this.getVacuumGripper02BoxStateForAngular__CachedResult;
    }

    public getVacuumGripper02BoxStateForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper02BoxStateForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper02BoxStateForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02BoxStateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper02BoxStateForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02BoxStateForAngular__update())
        )).then(__v => this.getVacuumGripper02BoxStateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper02BoxStateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getVacuumGripper02BoxState(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getVacuumGripper02BoxPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        const val_$: Array<SimPackage> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getPackages(__regObsToDomainObj, __regObsToStateVar), "_packages")));
        return val_$;
    }

    private getVacuumGripper02BoxPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getVacuumGripper02BoxPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper02BoxPackagesForAngular__CachedResult === undefined) {
            this.getVacuumGripper02BoxPackagesForAngular__CachedResult = null;
            this.getVacuumGripper02BoxPackagesForAngular__update();
        }
        return this.getVacuumGripper02BoxPackagesForAngular__CachedResult;
    }

    public getVacuumGripper02BoxPackagesForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper02BoxPackagesForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper02BoxPackagesForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02BoxPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper02BoxPackagesForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02BoxPackagesForAngular__update())
        )).then(__v => this.getVacuumGripper02BoxPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getVacuumGripper02BoxPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getVacuumGripper02BoxPackages(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getGemGridCell2A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell2A_4(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell2AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell2AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell2AForAngular__CachedResult === undefined) {
            this.getGemGridCell2AForAngular__CachedResult = null;
            this.getGemGridCell2AForAngular__update();
        }
        return this.getGemGridCell2AForAngular__CachedResult;
    }

    public getGemGridCell2AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell2AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell2AForAngular__update' + this.computeHash([]), () => this.getGemGridCell2AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell2AForAngular__update' + this.computeHash([]), () => this.getGemGridCell2AForAngular__update())
        )).then(__v => this.getGemGridCell2AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell2AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell2A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell3A_5(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell3A_5;
    }

    private getGemGridCell3A_5ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell3A_5ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell3A_5ForAngular__CachedResult === undefined) {
            this.getGemGridCell3A_5ForAngular__CachedResult = null;
            this.getGemGridCell3A_5ForAngular__update();
        }
        return this.getGemGridCell3A_5ForAngular__CachedResult;
    }

    public getGemGridCell3A_5ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell3A_5ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell3A_5ForAngular__update' + this.computeHash([]), () => this.getGemGridCell3A_5ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell3A_5ForAngular__update' + this.computeHash([]), () => this.getGemGridCell3A_5ForAngular__update())
        )).then(__v => this.getGemGridCell3A_5ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell3A_5ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell3A_5(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEdgeE2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "\u2193";
        return val_$;
    }

    private getEdgeE2ValueForAngular__CachedResult: string = undefined;
    public getEdgeE2ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEdgeE2ValueForAngular__CachedResult === undefined) {
            this.getEdgeE2ValueForAngular__CachedResult = null;
            this.getEdgeE2ValueForAngular__update();
        }
        return this.getEdgeE2ValueForAngular__CachedResult;
    }

    public getEdgeE2ValueForAngular__update(): void {
        
        Promise.resolve(this.getEdgeE2ValueForAngular(
            this.createDomainObserverRegisterFunction('getEdgeE2ValueForAngular__update' + this.computeHash([]), () => this.getEdgeE2ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEdgeE2ValueForAngular__update' + this.computeHash([]), () => this.getEdgeE2ValueForAngular__update())
        )).then(__v => this.getEdgeE2ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEdgeE2ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEdgeE2Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell3A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell3A_5(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell3AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell3AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell3AForAngular__CachedResult === undefined) {
            this.getGemGridCell3AForAngular__CachedResult = null;
            this.getGemGridCell3AForAngular__update();
        }
        return this.getGemGridCell3AForAngular__CachedResult;
    }

    public getGemGridCell3AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell3AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell3AForAngular__update' + this.computeHash([]), () => this.getGemGridCell3AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell3AForAngular__update' + this.computeHash([]), () => this.getGemGridCell3AForAngular__update())
        )).then(__v => this.getGemGridCell3AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell3AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell3A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell4A_6(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell4A_6;
    }

    private getGemGridCell4A_6ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell4A_6ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell4A_6ForAngular__CachedResult === undefined) {
            this.getGemGridCell4A_6ForAngular__CachedResult = null;
            this.getGemGridCell4A_6ForAngular__update();
        }
        return this.getGemGridCell4A_6ForAngular__CachedResult;
    }

    public getGemGridCell4A_6ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell4A_6ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell4A_6ForAngular__update' + this.computeHash([]), () => this.getGemGridCell4A_6ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell4A_6ForAngular__update' + this.computeHash([]), () => this.getGemGridCell4A_6ForAngular__update())
        )).then(__v => this.getGemGridCell4A_6ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell4A_6ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell4A_6(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getConveyorBelt01BoxMachineName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "ConveyorBelt01";
        return val_$;
    }

    private getConveyorBelt01BoxMachineNameForAngular__CachedResult: string = undefined;
    public getConveyorBelt01BoxMachineNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBelt01BoxMachineNameForAngular__CachedResult === undefined) {
            this.getConveyorBelt01BoxMachineNameForAngular__CachedResult = null;
            this.getConveyorBelt01BoxMachineNameForAngular__update();
        }
        return this.getConveyorBelt01BoxMachineNameForAngular__CachedResult;
    }

    public getConveyorBelt01BoxMachineNameForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBelt01BoxMachineNameForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBelt01BoxMachineNameForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01BoxMachineNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBelt01BoxMachineNameForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01BoxMachineNameForAngular__update())
        )).then(__v => this.getConveyorBelt01BoxMachineNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBelt01BoxMachineNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBelt01BoxMachineName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBelt01BoxState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false){
            return null;
        }
        const val_$: MachineState = __regObsToStateVar(this.getConveyorBelt01State(__regObsToDomainObj, __regObsToStateVar), "_conveyorBelt01State");
        return val_$;
    }

    private getConveyorBelt01BoxStateForAngular__CachedResult: MachineState = undefined;
    public getConveyorBelt01BoxStateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBelt01BoxStateForAngular__CachedResult === undefined) {
            this.getConveyorBelt01BoxStateForAngular__CachedResult = null;
            this.getConveyorBelt01BoxStateForAngular__update();
        }
        return this.getConveyorBelt01BoxStateForAngular__CachedResult;
    }

    public getConveyorBelt01BoxStateForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBelt01BoxStateForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBelt01BoxStateForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01BoxStateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBelt01BoxStateForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01BoxStateForAngular__update())
        )).then(__v => this.getConveyorBelt01BoxStateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBelt01BoxStateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getConveyorBelt01BoxState(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getConveyorBelt01BoxPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        const val_$: Array<SimPackage> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getPackages(__regObsToDomainObj, __regObsToStateVar), "_packages")));
        return val_$;
    }

    private getConveyorBelt01BoxPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getConveyorBelt01BoxPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBelt01BoxPackagesForAngular__CachedResult === undefined) {
            this.getConveyorBelt01BoxPackagesForAngular__CachedResult = null;
            this.getConveyorBelt01BoxPackagesForAngular__update();
        }
        return this.getConveyorBelt01BoxPackagesForAngular__CachedResult;
    }

    public getConveyorBelt01BoxPackagesForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBelt01BoxPackagesForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBelt01BoxPackagesForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01BoxPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBelt01BoxPackagesForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01BoxPackagesForAngular__update())
        )).then(__v => this.getConveyorBelt01BoxPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getConveyorBelt01BoxPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getConveyorBelt01BoxPackages(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getGemGridCell4A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell4A_6(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell4AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell4AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell4AForAngular__CachedResult === undefined) {
            this.getGemGridCell4AForAngular__CachedResult = null;
            this.getGemGridCell4AForAngular__update();
        }
        return this.getGemGridCell4AForAngular__CachedResult;
    }

    public getGemGridCell4AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell4AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell4AForAngular__update' + this.computeHash([]), () => this.getGemGridCell4AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell4AForAngular__update' + this.computeHash([]), () => this.getGemGridCell4AForAngular__update())
        )).then(__v => this.getGemGridCell4AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell4AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell4A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell5A_7(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell5A_7;
    }

    private getGemGridCell5A_7ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell5A_7ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell5A_7ForAngular__CachedResult === undefined) {
            this.getGemGridCell5A_7ForAngular__CachedResult = null;
            this.getGemGridCell5A_7ForAngular__update();
        }
        return this.getGemGridCell5A_7ForAngular__CachedResult;
    }

    public getGemGridCell5A_7ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell5A_7ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell5A_7ForAngular__update' + this.computeHash([]), () => this.getGemGridCell5A_7ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell5A_7ForAngular__update' + this.computeHash([]), () => this.getGemGridCell5A_7ForAngular__update())
        )).then(__v => this.getGemGridCell5A_7ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell5A_7ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell5A_7(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEdgeE3Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "\u2192";
        return val_$;
    }

    private getEdgeE3ValueForAngular__CachedResult: string = undefined;
    public getEdgeE3ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEdgeE3ValueForAngular__CachedResult === undefined) {
            this.getEdgeE3ValueForAngular__CachedResult = null;
            this.getEdgeE3ValueForAngular__update();
        }
        return this.getEdgeE3ValueForAngular__CachedResult;
    }

    public getEdgeE3ValueForAngular__update(): void {
        
        Promise.resolve(this.getEdgeE3ValueForAngular(
            this.createDomainObserverRegisterFunction('getEdgeE3ValueForAngular__update' + this.computeHash([]), () => this.getEdgeE3ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEdgeE3ValueForAngular__update' + this.computeHash([]), () => this.getEdgeE3ValueForAngular__update())
        )).then(__v => this.getEdgeE3ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEdgeE3ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEdgeE3Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell5A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell5A_7(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell5AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell5AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell5AForAngular__CachedResult === undefined) {
            this.getGemGridCell5AForAngular__CachedResult = null;
            this.getGemGridCell5AForAngular__update();
        }
        return this.getGemGridCell5AForAngular__CachedResult;
    }

    public getGemGridCell5AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell5AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell5AForAngular__update' + this.computeHash([]), () => this.getGemGridCell5AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell5AForAngular__update' + this.computeHash([]), () => this.getGemGridCell5AForAngular__update())
        )).then(__v => this.getGemGridCell5AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell5AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell5A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell6A_8(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell6A_8;
    }

    private getGemGridCell6A_8ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell6A_8ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell6A_8ForAngular__CachedResult === undefined) {
            this.getGemGridCell6A_8ForAngular__CachedResult = null;
            this.getGemGridCell6A_8ForAngular__update();
        }
        return this.getGemGridCell6A_8ForAngular__CachedResult;
    }

    public getGemGridCell6A_8ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell6A_8ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell6A_8ForAngular__update' + this.computeHash([]), () => this.getGemGridCell6A_8ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell6A_8ForAngular__update' + this.computeHash([]), () => this.getGemGridCell6A_8ForAngular__update())
        )).then(__v => this.getGemGridCell6A_8ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell6A_8ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell6A_8(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getVacuumGripper01BoxMachineName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "VacuumGripper01";
        return val_$;
    }

    private getVacuumGripper01BoxMachineNameForAngular__CachedResult: string = undefined;
    public getVacuumGripper01BoxMachineNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper01BoxMachineNameForAngular__CachedResult === undefined) {
            this.getVacuumGripper01BoxMachineNameForAngular__CachedResult = null;
            this.getVacuumGripper01BoxMachineNameForAngular__update();
        }
        return this.getVacuumGripper01BoxMachineNameForAngular__CachedResult;
    }

    public getVacuumGripper01BoxMachineNameForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper01BoxMachineNameForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper01BoxMachineNameForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01BoxMachineNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper01BoxMachineNameForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01BoxMachineNameForAngular__update())
        )).then(__v => this.getVacuumGripper01BoxMachineNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper01BoxMachineNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper01BoxMachineName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper01BoxState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false){
            return null;
        }
        const val_$: MachineState = __regObsToStateVar(this.getVacuumGripper01State(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper01State");
        return val_$;
    }

    private getVacuumGripper01BoxStateForAngular__CachedResult: MachineState = undefined;
    public getVacuumGripper01BoxStateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper01BoxStateForAngular__CachedResult === undefined) {
            this.getVacuumGripper01BoxStateForAngular__CachedResult = null;
            this.getVacuumGripper01BoxStateForAngular__update();
        }
        return this.getVacuumGripper01BoxStateForAngular__CachedResult;
    }

    public getVacuumGripper01BoxStateForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper01BoxStateForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper01BoxStateForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01BoxStateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper01BoxStateForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01BoxStateForAngular__update())
        )).then(__v => this.getVacuumGripper01BoxStateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper01BoxStateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getVacuumGripper01BoxState(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getVacuumGripper01BoxPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        const val_$: Array<SimPackage> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getPackages(__regObsToDomainObj, __regObsToStateVar), "_packages")));
        return val_$;
    }

    private getVacuumGripper01BoxPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getVacuumGripper01BoxPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper01BoxPackagesForAngular__CachedResult === undefined) {
            this.getVacuumGripper01BoxPackagesForAngular__CachedResult = null;
            this.getVacuumGripper01BoxPackagesForAngular__update();
        }
        return this.getVacuumGripper01BoxPackagesForAngular__CachedResult;
    }

    public getVacuumGripper01BoxPackagesForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper01BoxPackagesForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper01BoxPackagesForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01BoxPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper01BoxPackagesForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01BoxPackagesForAngular__update())
        )).then(__v => this.getVacuumGripper01BoxPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getVacuumGripper01BoxPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getVacuumGripper01BoxPackages(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getGemGridCell6A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell6A_8(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell6AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell6AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell6AForAngular__CachedResult === undefined) {
            this.getGemGridCell6AForAngular__CachedResult = null;
            this.getGemGridCell6AForAngular__update();
        }
        return this.getGemGridCell6AForAngular__CachedResult;
    }

    public getGemGridCell6AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell6AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell6AForAngular__update' + this.computeHash([]), () => this.getGemGridCell6AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell6AForAngular__update' + this.computeHash([]), () => this.getGemGridCell6AForAngular__update())
        )).then(__v => this.getGemGridCell6AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell6AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell6A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell7A_9(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell7A_9;
    }

    private getGemGridCell7A_9ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell7A_9ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell7A_9ForAngular__CachedResult === undefined) {
            this.getGemGridCell7A_9ForAngular__CachedResult = null;
            this.getGemGridCell7A_9ForAngular__update();
        }
        return this.getGemGridCell7A_9ForAngular__CachedResult;
    }

    public getGemGridCell7A_9ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell7A_9ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell7A_9ForAngular__update' + this.computeHash([]), () => this.getGemGridCell7A_9ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell7A_9ForAngular__update' + this.computeHash([]), () => this.getGemGridCell7A_9ForAngular__update())
        )).then(__v => this.getGemGridCell7A_9ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell7A_9ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell7A_9(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEdgeE4E5Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "\u2193 \u2191";
        return val_$;
    }

    private getEdgeE4E5ValueForAngular__CachedResult: string = undefined;
    public getEdgeE4E5ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEdgeE4E5ValueForAngular__CachedResult === undefined) {
            this.getEdgeE4E5ValueForAngular__CachedResult = null;
            this.getEdgeE4E5ValueForAngular__update();
        }
        return this.getEdgeE4E5ValueForAngular__CachedResult;
    }

    public getEdgeE4E5ValueForAngular__update(): void {
        
        Promise.resolve(this.getEdgeE4E5ValueForAngular(
            this.createDomainObserverRegisterFunction('getEdgeE4E5ValueForAngular__update' + this.computeHash([]), () => this.getEdgeE4E5ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEdgeE4E5ValueForAngular__update' + this.computeHash([]), () => this.getEdgeE4E5ValueForAngular__update())
        )).then(__v => this.getEdgeE4E5ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEdgeE4E5ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEdgeE4E5Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell7A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell7A_9(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell7AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell7AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell7AForAngular__CachedResult === undefined) {
            this.getGemGridCell7AForAngular__CachedResult = null;
            this.getGemGridCell7AForAngular__update();
        }
        return this.getGemGridCell7AForAngular__CachedResult;
    }

    public getGemGridCell7AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell7AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell7AForAngular__update' + this.computeHash([]), () => this.getGemGridCell7AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell7AForAngular__update' + this.computeHash([]), () => this.getGemGridCell7AForAngular__update())
        )).then(__v => this.getGemGridCell7AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell7AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell7A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell8A_10(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell8A_10;
    }

    private getGemGridCell8A_10ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell8A_10ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell8A_10ForAngular__CachedResult === undefined) {
            this.getGemGridCell8A_10ForAngular__CachedResult = null;
            this.getGemGridCell8A_10ForAngular__update();
        }
        return this.getGemGridCell8A_10ForAngular__CachedResult;
    }

    public getGemGridCell8A_10ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell8A_10ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell8A_10ForAngular__update' + this.computeHash([]), () => this.getGemGridCell8A_10ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell8A_10ForAngular__update' + this.computeHash([]), () => this.getGemGridCell8A_10ForAngular__update())
        )).then(__v => this.getGemGridCell8A_10ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell8A_10ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell8A_10(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMultiProcessing01BoxMachineName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "MultiProcessing01";
        return val_$;
    }

    private getMultiProcessing01BoxMachineNameForAngular__CachedResult: string = undefined;
    public getMultiProcessing01BoxMachineNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessing01BoxMachineNameForAngular__CachedResult === undefined) {
            this.getMultiProcessing01BoxMachineNameForAngular__CachedResult = null;
            this.getMultiProcessing01BoxMachineNameForAngular__update();
        }
        return this.getMultiProcessing01BoxMachineNameForAngular__CachedResult;
    }

    public getMultiProcessing01BoxMachineNameForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessing01BoxMachineNameForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessing01BoxMachineNameForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01BoxMachineNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessing01BoxMachineNameForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01BoxMachineNameForAngular__update())
        )).then(__v => this.getMultiProcessing01BoxMachineNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessing01BoxMachineNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessing01BoxMachineName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessing01BoxState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false){
            return null;
        }
        const val_$: MachineState = __regObsToStateVar(this.getMultiProcessing01State(__regObsToDomainObj, __regObsToStateVar), "_multiProcessing01State");
        return val_$;
    }

    private getMultiProcessing01BoxStateForAngular__CachedResult: MachineState = undefined;
    public getMultiProcessing01BoxStateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessing01BoxStateForAngular__CachedResult === undefined) {
            this.getMultiProcessing01BoxStateForAngular__CachedResult = null;
            this.getMultiProcessing01BoxStateForAngular__update();
        }
        return this.getMultiProcessing01BoxStateForAngular__CachedResult;
    }

    public getMultiProcessing01BoxStateForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessing01BoxStateForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessing01BoxStateForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01BoxStateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessing01BoxStateForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01BoxStateForAngular__update())
        )).then(__v => this.getMultiProcessing01BoxStateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessing01BoxStateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getMultiProcessing01BoxState(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMultiProcessing01BoxPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        const val_$: Array<SimPackage> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getPackages(__regObsToDomainObj, __regObsToStateVar), "_packages")));
        return val_$;
    }

    private getMultiProcessing01BoxPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getMultiProcessing01BoxPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessing01BoxPackagesForAngular__CachedResult === undefined) {
            this.getMultiProcessing01BoxPackagesForAngular__CachedResult = null;
            this.getMultiProcessing01BoxPackagesForAngular__update();
        }
        return this.getMultiProcessing01BoxPackagesForAngular__CachedResult;
    }

    public getMultiProcessing01BoxPackagesForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessing01BoxPackagesForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessing01BoxPackagesForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01BoxPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessing01BoxPackagesForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01BoxPackagesForAngular__update())
        )).then(__v => this.getMultiProcessing01BoxPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMultiProcessing01BoxPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getMultiProcessing01BoxPackages(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getGemGridCell8A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell8A_10(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell8AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell8AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell8AForAngular__CachedResult === undefined) {
            this.getGemGridCell8AForAngular__CachedResult = null;
            this.getGemGridCell8AForAngular__update();
        }
        return this.getGemGridCell8AForAngular__CachedResult;
    }

    public getGemGridCell8AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell8AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell8AForAngular__update' + this.computeHash([]), () => this.getGemGridCell8AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell8AForAngular__update' + this.computeHash([]), () => this.getGemGridCell8AForAngular__update())
        )).then(__v => this.getGemGridCell8AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell8AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell8A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell9A_11(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell9A_11;
    }

    private getGemGridCell9A_11ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell9A_11ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell9A_11ForAngular__CachedResult === undefined) {
            this.getGemGridCell9A_11ForAngular__CachedResult = null;
            this.getGemGridCell9A_11ForAngular__update();
        }
        return this.getGemGridCell9A_11ForAngular__CachedResult;
    }

    public getGemGridCell9A_11ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell9A_11ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell9A_11ForAngular__update' + this.computeHash([]), () => this.getGemGridCell9A_11ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell9A_11ForAngular__update' + this.computeHash([]), () => this.getGemGridCell9A_11ForAngular__update())
        )).then(__v => this.getGemGridCell9A_11ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell9A_11ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell9A_11(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell9B_12(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell9B_12;
    }

    private getGemGridCell9B_12ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell9B_12ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell9B_12ForAngular__CachedResult === undefined) {
            this.getGemGridCell9B_12ForAngular__CachedResult = null;
            this.getGemGridCell9B_12ForAngular__update();
        }
        return this.getGemGridCell9B_12ForAngular__CachedResult;
    }

    public getGemGridCell9B_12ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell9B_12ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell9B_12ForAngular__update' + this.computeHash([]), () => this.getGemGridCell9B_12ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell9B_12ForAngular__update' + this.computeHash([]), () => this.getGemGridCell9B_12ForAngular__update())
        )).then(__v => this.getGemGridCell9B_12ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell9B_12ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell9B_12(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEdgeE6Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "\u2191";
        return val_$;
    }

    private getEdgeE6ValueForAngular__CachedResult: string = undefined;
    public getEdgeE6ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEdgeE6ValueForAngular__CachedResult === undefined) {
            this.getEdgeE6ValueForAngular__CachedResult = null;
            this.getEdgeE6ValueForAngular__update();
        }
        return this.getEdgeE6ValueForAngular__CachedResult;
    }

    public getEdgeE6ValueForAngular__update(): void {
        
        Promise.resolve(this.getEdgeE6ValueForAngular(
            this.createDomainObserverRegisterFunction('getEdgeE6ValueForAngular__update' + this.computeHash([]), () => this.getEdgeE6ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEdgeE6ValueForAngular__update' + this.computeHash([]), () => this.getEdgeE6ValueForAngular__update())
        )).then(__v => this.getEdgeE6ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEdgeE6ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEdgeE6Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell9A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell9A_11(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell9AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell9AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell9AForAngular__CachedResult === undefined) {
            this.getGemGridCell9AForAngular__CachedResult = null;
            this.getGemGridCell9AForAngular__update();
        }
        return this.getGemGridCell9AForAngular__CachedResult;
    }

    public getGemGridCell9AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell9AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell9AForAngular__update' + this.computeHash([]), () => this.getGemGridCell9AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell9AForAngular__update' + this.computeHash([]), () => this.getGemGridCell9AForAngular__update())
        )).then(__v => this.getGemGridCell9AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell9AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell9A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getGemGridCell9B(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell9B_12(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell9BForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell9BForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell9BForAngular__CachedResult === undefined) {
            this.getGemGridCell9BForAngular__CachedResult = null;
            this.getGemGridCell9BForAngular__update();
        }
        return this.getGemGridCell9BForAngular__CachedResult;
    }

    public getGemGridCell9BForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell9BForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell9BForAngular__update' + this.computeHash([]), () => this.getGemGridCell9BForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell9BForAngular__update' + this.computeHash([]), () => this.getGemGridCell9BForAngular__update())
        )).then(__v => this.getGemGridCell9BForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell9BForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell9B(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell10A_13(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell10A_13;
    }

    private getGemGridCell10A_13ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell10A_13ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell10A_13ForAngular__CachedResult === undefined) {
            this.getGemGridCell10A_13ForAngular__CachedResult = null;
            this.getGemGridCell10A_13ForAngular__update();
        }
        return this.getGemGridCell10A_13ForAngular__CachedResult;
    }

    public getGemGridCell10A_13ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell10A_13ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell10A_13ForAngular__update' + this.computeHash([]), () => this.getGemGridCell10A_13ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell10A_13ForAngular__update' + this.computeHash([]), () => this.getGemGridCell10A_13ForAngular__update())
        )).then(__v => this.getGemGridCell10A_13ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell10A_13ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell10A_13(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getHighBay01BoxMachineName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "HighBay01";
        return val_$;
    }

    private getHighBay01BoxMachineNameForAngular__CachedResult: string = undefined;
    public getHighBay01BoxMachineNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBay01BoxMachineNameForAngular__CachedResult === undefined) {
            this.getHighBay01BoxMachineNameForAngular__CachedResult = null;
            this.getHighBay01BoxMachineNameForAngular__update();
        }
        return this.getHighBay01BoxMachineNameForAngular__CachedResult;
    }

    public getHighBay01BoxMachineNameForAngular__update(): void {
        
        Promise.resolve(this.getHighBay01BoxMachineNameForAngular(
            this.createDomainObserverRegisterFunction('getHighBay01BoxMachineNameForAngular__update' + this.computeHash([]), () => this.getHighBay01BoxMachineNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBay01BoxMachineNameForAngular__update' + this.computeHash([]), () => this.getHighBay01BoxMachineNameForAngular__update())
        )).then(__v => this.getHighBay01BoxMachineNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBay01BoxMachineNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBay01BoxMachineName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBay01BoxState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false){
            return null;
        }
        const val_$: MachineState = __regObsToStateVar(this.getHighBay01State(__regObsToDomainObj, __regObsToStateVar), "_highBay01State");
        return val_$;
    }

    private getHighBay01BoxStateForAngular__CachedResult: MachineState = undefined;
    public getHighBay01BoxStateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBay01BoxStateForAngular__CachedResult === undefined) {
            this.getHighBay01BoxStateForAngular__CachedResult = null;
            this.getHighBay01BoxStateForAngular__update();
        }
        return this.getHighBay01BoxStateForAngular__CachedResult;
    }

    public getHighBay01BoxStateForAngular__update(): void {
        
        Promise.resolve(this.getHighBay01BoxStateForAngular(
            this.createDomainObserverRegisterFunction('getHighBay01BoxStateForAngular__update' + this.computeHash([]), () => this.getHighBay01BoxStateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBay01BoxStateForAngular__update' + this.computeHash([]), () => this.getHighBay01BoxStateForAngular__update())
        )).then(__v => this.getHighBay01BoxStateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBay01BoxStateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getHighBay01BoxState(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getHighBay01BoxPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        const val_$: Array<SimPackage> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getPackages(__regObsToDomainObj, __regObsToStateVar), "_packages")));
        return val_$;
    }

    private getHighBay01BoxPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getHighBay01BoxPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBay01BoxPackagesForAngular__CachedResult === undefined) {
            this.getHighBay01BoxPackagesForAngular__CachedResult = null;
            this.getHighBay01BoxPackagesForAngular__update();
        }
        return this.getHighBay01BoxPackagesForAngular__CachedResult;
    }

    public getHighBay01BoxPackagesForAngular__update(): void {
        
        Promise.resolve(this.getHighBay01BoxPackagesForAngular(
            this.createDomainObserverRegisterFunction('getHighBay01BoxPackagesForAngular__update' + this.computeHash([]), () => this.getHighBay01BoxPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBay01BoxPackagesForAngular__update' + this.computeHash([]), () => this.getHighBay01BoxPackagesForAngular__update())
        )).then(__v => this.getHighBay01BoxPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getHighBay01BoxPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getHighBay01BoxPackages(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getGemGridCell10A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell10A_13(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell10AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell10AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell10AForAngular__CachedResult === undefined) {
            this.getGemGridCell10AForAngular__CachedResult = null;
            this.getGemGridCell10AForAngular__update();
        }
        return this.getGemGridCell10AForAngular__CachedResult;
    }

    public getGemGridCell10AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell10AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell10AForAngular__update' + this.computeHash([]), () => this.getGemGridCell10AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell10AForAngular__update' + this.computeHash([]), () => this.getGemGridCell10AForAngular__update())
        )).then(__v => this.getGemGridCell10AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell10AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell10A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLineGridWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "32rem";
        return val_$;
    }

    private getLineGridWidthForAngular__CachedResult: string = undefined;
    public getLineGridWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridWidthForAngular__CachedResult === undefined) {
            this.getLineGridWidthForAngular__CachedResult = null;
            this.getLineGridWidthForAngular__update();
        }
        return this.getLineGridWidthForAngular__CachedResult;
    }

    public getLineGridWidthForAngular__update(): void {
        
        Promise.resolve(this.getLineGridWidthForAngular(
            this.createDomainObserverRegisterFunction('getLineGridWidthForAngular__update' + this.computeHash([]), () => this.getLineGridWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridWidthForAngular__update' + this.computeHash([]), () => this.getLineGridWidthForAngular__update())
        )).then(__v => this.getLineGridWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineGridWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineGridWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getLineGridX(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        const val_$: Array<string> = (await GemListUtil.toArraySync(await this.getLineGridX_0(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getLineGridXForAngular__CachedResult: Array<string> = undefined;
    public getLineGridXForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridXForAngular__CachedResult === undefined) {
            this.getLineGridXForAngular__CachedResult = null;
            this.getLineGridXForAngular__update();
        }
        return this.getLineGridXForAngular__CachedResult;
    }

    public getLineGridXForAngular__update(): void {
        
        Promise.resolve(this.getLineGridXForAngular(
            this.createDomainObserverRegisterFunction('getLineGridXForAngular__update' + this.computeHash([]), () => this.getLineGridXForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridXForAngular__update' + this.computeHash([]), () => this.getLineGridXForAngular__update())
        )).then(__v => this.getLineGridXForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineGridXForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getLineGridX(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getLineGridY(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        const val_$: Array<string> = (await GemListUtil.toArraySync(await this.getLineGridY_1(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getLineGridYForAngular__CachedResult: Array<string> = undefined;
    public getLineGridYForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridYForAngular__CachedResult === undefined) {
            this.getLineGridYForAngular__CachedResult = null;
            this.getLineGridYForAngular__update();
        }
        return this.getLineGridYForAngular__CachedResult;
    }

    public getLineGridYForAngular__update(): void {
        
        Promise.resolve(this.getLineGridYForAngular(
            this.createDomainObserverRegisterFunction('getLineGridYForAngular__update' + this.computeHash([]), () => this.getLineGridYForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridYForAngular__update' + this.computeHash([]), () => this.getLineGridYForAngular__update())
        )).then(__v => this.getLineGridYForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineGridYForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getLineGridY(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLineGridRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getLineGridRowGapForAngular__CachedResult: string = undefined;
    public getLineGridRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridRowGapForAngular__CachedResult === undefined) {
            this.getLineGridRowGapForAngular__CachedResult = null;
            this.getLineGridRowGapForAngular__update();
        }
        return this.getLineGridRowGapForAngular__CachedResult;
    }

    public getLineGridRowGapForAngular__update(): void {
        
        Promise.resolve(this.getLineGridRowGapForAngular(
            this.createDomainObserverRegisterFunction('getLineGridRowGapForAngular__update' + this.computeHash([]), () => this.getLineGridRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridRowGapForAngular__update' + this.computeHash([]), () => this.getLineGridRowGapForAngular__update())
        )).then(__v => this.getLineGridRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineGridRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineGridRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public hasPackages(val_$_$0: Array<SimPackage>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getLegendTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Packages in the line";
        return val_$;
    }

    private getLegendTitleValueForAngular__CachedResult: string = undefined;
    public getLegendTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLegendTitleValueForAngular__CachedResult === undefined) {
            this.getLegendTitleValueForAngular__CachedResult = null;
            this.getLegendTitleValueForAngular__update();
        }
        return this.getLegendTitleValueForAngular__CachedResult;
    }

    public getLegendTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getLegendTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getLegendTitleValueForAngular__update' + this.computeHash([]), () => this.getLegendTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLegendTitleValueForAngular__update' + this.computeHash([]), () => this.getLegendTitleValueForAngular__update())
        )).then(__v => this.getLegendTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLegendTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLegendTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLegendText(val_$_$0: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getLegendEntryValue(entry: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(entry);
        if (false){
            return null;
        }
        const val_$: string = this.getLegendText(entry, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLegendEntryValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getLegendEntryValueForAngular__ChangeDetection(entry: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLegendEntryValueForAngular__CachedResult.get([entry.getGemId()]) === undefined) {
            this.getLegendEntryValueForAngular__CachedResult.set([entry.getGemId()], null);
            this.getLegendEntryValueForAngular__update(entry);
        }
        return this.getLegendEntryValueForAngular__CachedResult.get([entry.getGemId()]);
    }

    public getLegendEntryValueForAngular__update(entry: SimPackage): void {
        
        Promise.resolve(this.getLegendEntryValueForAngular(entry,
            this.createDomainObserverRegisterFunction('getLegendEntryValueForAngular__update' + this.computeHash([entry]), () => this.getLegendEntryValueForAngular__update(entry)),
            this.createStateVarObserverRegisterFunction('getLegendEntryValueForAngular__update' + this.computeHash([entry]), () => this.getLegendEntryValueForAngular__update(entry))
        )).then(__v => this.getLegendEntryValueForAngular__CachedResult.set([entry.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getLegendEntryValueForAngular(entry: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(entry);
        return this.getLegendEntryValue(entry, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt12Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(__regObsToStateVar(await this.getPackages(__regObsToDomainObj, __regObsToStateVar), "_packages")));
    }

    private getIt12IterableForAngular__CachedResult: Array<SimPackage> = undefined;
    public getIt12IterableForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt12IterableForAngular__CachedResult === undefined) {
            this.getIt12IterableForAngular__CachedResult = null;
            this.getIt12IterableForAngular__update();
        }
        return this.getIt12IterableForAngular__CachedResult;
    }

    public getIt12IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt12IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt12IterableForAngular__update' + this.computeHash([]), () => this.getIt12IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt12IterableForAngular__update' + this.computeHash([]), () => this.getIt12IterableForAngular__update())
        )).then(__v => this.getIt12IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt12IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt12Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLegendListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLegendListHeightForAngular__CachedResult: string = undefined;
    public getLegendListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLegendListHeightForAngular__CachedResult === undefined) {
            this.getLegendListHeightForAngular__CachedResult = null;
            this.getLegendListHeightForAngular__update();
        }
        return this.getLegendListHeightForAngular__CachedResult;
    }

    public getLegendListHeightForAngular__update(): void {
        
        Promise.resolve(this.getLegendListHeightForAngular(
            this.createDomainObserverRegisterFunction('getLegendListHeightForAngular__update' + this.computeHash([]), () => this.getLegendListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLegendListHeightForAngular__update' + this.computeHash([]), () => this.getLegendListHeightForAngular__update())
        )).then(__v => this.getLegendListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLegendListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLegendListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLegendWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "20rem";
        return val_$;
    }

    private getLegendWidthForAngular__CachedResult: string = undefined;
    public getLegendWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLegendWidthForAngular__CachedResult === undefined) {
            this.getLegendWidthForAngular__CachedResult = null;
            this.getLegendWidthForAngular__update();
        }
        return this.getLegendWidthForAngular__CachedResult;
    }

    public getLegendWidthForAngular__update(): void {
        
        Promise.resolve(this.getLegendWidthForAngular(
            this.createDomainObserverRegisterFunction('getLegendWidthForAngular__update' + this.computeHash([]), () => this.getLegendWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLegendWidthForAngular__update' + this.computeHash([]), () => this.getLegendWidthForAngular__update())
        )).then(__v => this.getLegendWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLegendWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLegendWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLegendHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLegendHeightForAngular__CachedResult: string = undefined;
    public getLegendHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLegendHeightForAngular__CachedResult === undefined) {
            this.getLegendHeightForAngular__CachedResult = null;
            this.getLegendHeightForAngular__update();
        }
        return this.getLegendHeightForAngular__CachedResult;
    }

    public getLegendHeightForAngular__update(): void {
        
        Promise.resolve(this.getLegendHeightForAngular(
            this.createDomainObserverRegisterFunction('getLegendHeightForAngular__update' + this.computeHash([]), () => this.getLegendHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLegendHeightForAngular__update' + this.computeHash([]), () => this.getLegendHeightForAngular__update())
        )).then(__v => this.getLegendHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLegendHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLegendHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard11Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return this.hasPackages((await GemListUtil.toArraySync(__regObsToStateVar((await this.getPackages(__regObsToDomainObj, __regObsToStateVar)), "_packages"))), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard11ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard11ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard11ConditionForAngular__CachedResult === undefined) {
            this.getGuard11ConditionForAngular__CachedResult = null;
            this.getGuard11ConditionForAngular__update();
        }
        return this.getGuard11ConditionForAngular__CachedResult;
    }

    public getGuard11ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard11ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard11ConditionForAngular__update' + this.computeHash([]), () => this.getGuard11ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard11ConditionForAngular__update' + this.computeHash([]), () => this.getGuard11ConditionForAngular__update())
        )).then(__v => this.getGuard11ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGuard11ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard11Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchematicRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSchematicRowHeightForAngular__CachedResult: string = undefined;
    public getSchematicRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicRowHeightForAngular__CachedResult === undefined) {
            this.getSchematicRowHeightForAngular__CachedResult = null;
            this.getSchematicRowHeightForAngular__update();
        }
        return this.getSchematicRowHeightForAngular__CachedResult;
    }

    public getSchematicRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getSchematicRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getSchematicRowHeightForAngular__update' + this.computeHash([]), () => this.getSchematicRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicRowHeightForAngular__update' + this.computeHash([]), () => this.getSchematicRowHeightForAngular__update())
        )).then(__v => this.getSchematicRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchematicRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchematicRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchematicRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getSchematicRowWrapForAngular__CachedResult: string = undefined;
    public getSchematicRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicRowWrapForAngular__CachedResult === undefined) {
            this.getSchematicRowWrapForAngular__CachedResult = null;
            this.getSchematicRowWrapForAngular__update();
        }
        return this.getSchematicRowWrapForAngular__CachedResult;
    }

    public getSchematicRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getSchematicRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getSchematicRowWrapForAngular__update' + this.computeHash([]), () => this.getSchematicRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicRowWrapForAngular__update' + this.computeHash([]), () => this.getSchematicRowWrapForAngular__update())
        )).then(__v => this.getSchematicRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchematicRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchematicRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchematicRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getSchematicRowColGapForAngular__CachedResult: string = undefined;
    public getSchematicRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicRowColGapForAngular__CachedResult === undefined) {
            this.getSchematicRowColGapForAngular__CachedResult = null;
            this.getSchematicRowColGapForAngular__update();
        }
        return this.getSchematicRowColGapForAngular__CachedResult;
    }

    public getSchematicRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getSchematicRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getSchematicRowColGapForAngular__update' + this.computeHash([]), () => this.getSchematicRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicRowColGapForAngular__update' + this.computeHash([]), () => this.getSchematicRowColGapForAngular__update())
        )).then(__v => this.getSchematicRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchematicRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchematicRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchematicRowHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getSchematicRowHAlignForAngular__CachedResult: string = undefined;
    public getSchematicRowHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicRowHAlignForAngular__CachedResult === undefined) {
            this.getSchematicRowHAlignForAngular__CachedResult = null;
            this.getSchematicRowHAlignForAngular__update();
        }
        return this.getSchematicRowHAlignForAngular__CachedResult;
    }

    public getSchematicRowHAlignForAngular__update(): void {
        
        Promise.resolve(this.getSchematicRowHAlignForAngular(
            this.createDomainObserverRegisterFunction('getSchematicRowHAlignForAngular__update' + this.computeHash([]), () => this.getSchematicRowHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicRowHAlignForAngular__update' + this.computeHash([]), () => this.getSchematicRowHAlignForAngular__update())
        )).then(__v => this.getSchematicRowHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchematicRowHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchematicRowHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt12Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getPackages()));
            for(let index = 0; index < array.length; index++) {
                let entry = array[index];
                {
                }
            }
        }
    }

    async initGemGridCell10A_13() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell10A_13 = tmp_$;
        await this.initIt12Iterable();
    }

    async initGemGridCell9B_12() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(4)>0);
        this.gemGridCell9B_12 = tmp_$;
        await this.initGemGridCell10A_13();
    }

    async initGemGridCell9A_11() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(2)>0);
        this.gemGridCell9A_11 = tmp_$;
        await this.initGemGridCell9B_12();
    }

    async initGemGridCell8A_10() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(7)>0);
        this.gemGridCell8A_10 = tmp_$;
        await this.initGemGridCell9A_11();
    }

    async initGemGridCell7A_9() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(6)>0);
        this.gemGridCell7A_9 = tmp_$;
        await this.initGemGridCell8A_10();
    }

    async initGemGridCell6A_8() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(5)>0);
        this.gemGridCell6A_8 = tmp_$;
        await this.initGemGridCell7A_9();
    }

    async initGemGridCell5A_7() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(2)>0);
        /* add */(tmp_$.push(5)>0);
        this.gemGridCell5A_7 = tmp_$;
        await this.initGemGridCell6A_8();
    }

    async initGemGridCell4A_6() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(5)>0);
        this.gemGridCell4A_6 = tmp_$;
        await this.initGemGridCell5A_7();
    }

    async initGemGridCell3A_5() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(4)>0);
        this.gemGridCell3A_5 = tmp_$;
        await this.initGemGridCell4A_6();
    }

    async initGemGridCell2A_4() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(3)>0);
        this.gemGridCell2A_4 = tmp_$;
        await this.initGemGridCell3A_5();
    }

    async initGemGridCell1A_3() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(2)>0);
        this.gemGridCell1A_3 = tmp_$;
        await this.initGemGridCell2A_4();
    }

    async initGemGridCell0A_2() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell0A_2 = tmp_$;
        await this.initGemGridCell1A_3();
    }

    async initLineGridY_1() {
        const tmp_$: Array<string> = <any>([]);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        this.lineGridY_1 = tmp_$;
        await this.initGemGridCell0A_2();
    }

    async initLineGridX_0() {
        const tmp_$: Array<string> = <any>([]);
        /* add */(tmp_$.push("14rem")>0);
        /* add */(tmp_$.push("4rem")>0);
        /* add */(tmp_$.push("14rem")>0);
        this.lineGridX_0 = tmp_$;
        await this.initLineGridY_1();
    }

    async initPackages() {
        if (!this._packagesSetExternally){
            this.setPackagesInternal((await GemListUtil.toArraySync((await FtdtManager.getSimPackageList()))));
        }
        await this.initLineGridX_0();
    }

    async initHighBay01State() {
        if (!this._highBay01StateSetExternally){
        }
        await this.initPackages();
    }

    async initMultiProcessing01State() {
        if (!this._multiProcessing01StateSetExternally){
        }
        await this.initHighBay01State();
    }

    async initVacuumGripper01State() {
        if (!this._vacuumGripper01StateSetExternally){
        }
        await this.initMultiProcessing01State();
    }

    async initConveyorBelt01State() {
        if (!this._conveyorBelt01StateSetExternally){
        }
        await this.initVacuumGripper01State();
    }

    async initVacuumGripper02State() {
        if (!this._vacuumGripper02StateSetExternally){
        }
        await this.initConveyorBelt01State();
    }

    async initSortingLine01State() {
        if (!this._sortingLine01StateSetExternally){
        }
        await this.initVacuumGripper02State();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSortingLine01State();
    }

    public destroy() {
    }
}
LineSchematicTOP["__class"] = "gui.LineSchematicTOP";



