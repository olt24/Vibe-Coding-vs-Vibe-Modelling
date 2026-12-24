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

    /*private*/ _simPackages: Array<SimPackage>;

    _simPackagesSetExternally: boolean;

    schematicGridX_0: Array<string>;

    schematicGridY_1: Array<string>;

    gemGridCell0A_2: Array<number>;

    gemGridCell2A_3: Array<number>;

    gemGridCell4A_4: Array<number>;

    gemGridCell5A_5: Array<number>;

    gemGridCell5B_6: Array<number>;

    gemGridCell6A_7: Array<number>;

    gemGridCell8A_8: Array<number>;

    gemGridCell9A_9: Array<number>;

    gemGridCell11A_10: Array<number>;

    gemGridCell12A_11: Array<number>;

    gemGridCell14A_12: Array<number>;

    gemGridCell15A_13: Array<number>;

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
        if (this._simPackages === undefined) { this._simPackages = null; }
        this._simPackagesSetExternally = false;
        if (this.schematicGridX_0 === undefined) { this.schematicGridX_0 = null; }
        if (this.schematicGridY_1 === undefined) { this.schematicGridY_1 = null; }
        if (this.gemGridCell0A_2 === undefined) { this.gemGridCell0A_2 = null; }
        if (this.gemGridCell2A_3 === undefined) { this.gemGridCell2A_3 = null; }
        if (this.gemGridCell4A_4 === undefined) { this.gemGridCell4A_4 = null; }
        if (this.gemGridCell5A_5 === undefined) { this.gemGridCell5A_5 = null; }
        if (this.gemGridCell5B_6 === undefined) { this.gemGridCell5B_6 = null; }
        if (this.gemGridCell6A_7 === undefined) { this.gemGridCell6A_7 = null; }
        if (this.gemGridCell8A_8 === undefined) { this.gemGridCell8A_8 = null; }
        if (this.gemGridCell9A_9 === undefined) { this.gemGridCell9A_9 = null; }
        if (this.gemGridCell11A_10 === undefined) { this.gemGridCell11A_10 = null; }
        if (this.gemGridCell12A_11 === undefined) { this.gemGridCell12A_11 = null; }
        if (this.gemGridCell14A_12 === undefined) { this.gemGridCell14A_12 = null; }
        if (this.gemGridCell15A_13 === undefined) { this.gemGridCell15A_13 = null; }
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

    public getSimPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimPackage> {
        return this._simPackages;
    }

    private getSimPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getSimPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimPackagesForAngular__CachedResult === undefined) {
            this.getSimPackagesForAngular__CachedResult = null;
            this.getSimPackagesForAngular__update();
        }
        return this.getSimPackagesForAngular__CachedResult;
    }

    public getSimPackagesForAngular__update(): void {
        
        Promise.resolve(this.getSimPackagesForAngular(
            this.createDomainObserverRegisterFunction('getSimPackagesForAngular__update' + this.computeHash([]), () => this.getSimPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimPackagesForAngular__update' + this.computeHash([]), () => this.getSimPackagesForAngular__update())
        )).then(__v => this.getSimPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSimPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))));
    }

    public notifySimPackagesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simPackages", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getSimPackagesForAngular__update();
    }

    public setSimPackages(val: Array<SimPackage>) {
        this._simPackagesSetExternally = true;
        this._simPackages = val;
        this.notifySimPackagesObservers();
    }

    setSimPackagesInternal(val: Array<SimPackage>) {
        this._simPackages = val;
    }

    public getSchematicGridX_0(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.schematicGridX_0;
    }

    private getSchematicGridX_0ForAngular__CachedResult: Array<string> = undefined;
    public getSchematicGridX_0ForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicGridX_0ForAngular__CachedResult === undefined) {
            this.getSchematicGridX_0ForAngular__CachedResult = null;
            this.getSchematicGridX_0ForAngular__update();
        }
        return this.getSchematicGridX_0ForAngular__CachedResult;
    }

    public getSchematicGridX_0ForAngular__update(): void {
        
        Promise.resolve(this.getSchematicGridX_0ForAngular(
            this.createDomainObserverRegisterFunction('getSchematicGridX_0ForAngular__update' + this.computeHash([]), () => this.getSchematicGridX_0ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicGridX_0ForAngular__update' + this.computeHash([]), () => this.getSchematicGridX_0ForAngular__update())
        )).then(__v => this.getSchematicGridX_0ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchematicGridX_0ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSchematicGridX_0(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSchematicGridY_1(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.schematicGridY_1;
    }

    private getSchematicGridY_1ForAngular__CachedResult: Array<string> = undefined;
    public getSchematicGridY_1ForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicGridY_1ForAngular__CachedResult === undefined) {
            this.getSchematicGridY_1ForAngular__CachedResult = null;
            this.getSchematicGridY_1ForAngular__update();
        }
        return this.getSchematicGridY_1ForAngular__CachedResult;
    }

    public getSchematicGridY_1ForAngular__update(): void {
        
        Promise.resolve(this.getSchematicGridY_1ForAngular(
            this.createDomainObserverRegisterFunction('getSchematicGridY_1ForAngular__update' + this.computeHash([]), () => this.getSchematicGridY_1ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicGridY_1ForAngular__update' + this.computeHash([]), () => this.getSchematicGridY_1ForAngular__update())
        )).then(__v => this.getSchematicGridY_1ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchematicGridY_1ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSchematicGridY_1(__regObsToDomainObj, __regObsToStateVar)))));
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

    public async getSortingLine01Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getSortingLine01Colour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public getMachineBox1Name(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "SortingLine01";
        return val_$;
    }

    private getMachineBox1NameForAngular__CachedResult: string = undefined;
    public getMachineBox1NameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox1NameForAngular__CachedResult === undefined) {
            this.getMachineBox1NameForAngular__CachedResult = null;
            this.getMachineBox1NameForAngular__update();
        }
        return this.getMachineBox1NameForAngular__CachedResult;
    }

    public getMachineBox1NameForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox1NameForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox1NameForAngular__update' + this.computeHash([]), () => this.getMachineBox1NameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox1NameForAngular__update' + this.computeHash([]), () => this.getMachineBox1NameForAngular__update())
        )).then(__v => this.getMachineBox1NameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBox1NameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineBox1Name(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineBox1State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false){
            return null;
        }
        const val_$: MachineState = __regObsToStateVar(this.getSortingLine01State(__regObsToDomainObj, __regObsToStateVar), "_sortingLine01State");
        return val_$;
    }

    private getMachineBox1StateForAngular__CachedResult: MachineState = undefined;
    public getMachineBox1StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox1StateForAngular__CachedResult === undefined) {
            this.getMachineBox1StateForAngular__CachedResult = null;
            this.getMachineBox1StateForAngular__update();
        }
        return this.getMachineBox1StateForAngular__CachedResult;
    }

    public getMachineBox1StateForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox1StateForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox1StateForAngular__update' + this.computeHash([]), () => this.getMachineBox1StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox1StateForAngular__update' + this.computeHash([]), () => this.getMachineBox1StateForAngular__update())
        )).then(__v => this.getMachineBox1StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBox1StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getMachineBox1State(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineBox1PackageLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getSortingLine01Label(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineBox1PackageLabelForAngular__CachedResult: string = undefined;
    public getMachineBox1PackageLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox1PackageLabelForAngular__CachedResult === undefined) {
            this.getMachineBox1PackageLabelForAngular__CachedResult = null;
            this.getMachineBox1PackageLabelForAngular__update();
        }
        return this.getMachineBox1PackageLabelForAngular__CachedResult;
    }

    public getMachineBox1PackageLabelForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox1PackageLabelForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox1PackageLabelForAngular__update' + this.computeHash([]), () => this.getMachineBox1PackageLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox1PackageLabelForAngular__update' + this.computeHash([]), () => this.getMachineBox1PackageLabelForAngular__update())
        )).then(__v => this.getMachineBox1PackageLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineBox1PackageLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineBox1PackageLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineBox1PackageColour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getSortingLine01Colour(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineBox1PackageColourForAngular__CachedResult: string = undefined;
    public getMachineBox1PackageColourForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox1PackageColourForAngular__CachedResult === undefined) {
            this.getMachineBox1PackageColourForAngular__CachedResult = null;
            this.getMachineBox1PackageColourForAngular__update();
        }
        return this.getMachineBox1PackageColourForAngular__CachedResult;
    }

    public getMachineBox1PackageColourForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox1PackageColourForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox1PackageColourForAngular__update' + this.computeHash([]), () => this.getMachineBox1PackageColourForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox1PackageColourForAngular__update' + this.computeHash([]), () => this.getMachineBox1PackageColourForAngular__update())
        )).then(__v => this.getMachineBox1PackageColourForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineBox1PackageColourForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineBox1PackageColour(__regObsToDomainObj, __regObsToStateVar);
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

    public getGemGridCell2A_3(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell2A_3;
    }

    private getGemGridCell2A_3ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell2A_3ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell2A_3ForAngular__CachedResult === undefined) {
            this.getGemGridCell2A_3ForAngular__CachedResult = null;
            this.getGemGridCell2A_3ForAngular__update();
        }
        return this.getGemGridCell2A_3ForAngular__CachedResult;
    }

    public getGemGridCell2A_3ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell2A_3ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell2A_3ForAngular__update' + this.computeHash([]), () => this.getGemGridCell2A_3ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell2A_3ForAngular__update' + this.computeHash([]), () => this.getGemGridCell2A_3ForAngular__update())
        )).then(__v => this.getGemGridCell2A_3ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell2A_3ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell2A_3(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getHighBay01Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getHighBay01Colour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public getMachineBox3Name(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "HighBay01";
        return val_$;
    }

    private getMachineBox3NameForAngular__CachedResult: string = undefined;
    public getMachineBox3NameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox3NameForAngular__CachedResult === undefined) {
            this.getMachineBox3NameForAngular__CachedResult = null;
            this.getMachineBox3NameForAngular__update();
        }
        return this.getMachineBox3NameForAngular__CachedResult;
    }

    public getMachineBox3NameForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox3NameForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox3NameForAngular__update' + this.computeHash([]), () => this.getMachineBox3NameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox3NameForAngular__update' + this.computeHash([]), () => this.getMachineBox3NameForAngular__update())
        )).then(__v => this.getMachineBox3NameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBox3NameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineBox3Name(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineBox3State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false){
            return null;
        }
        const val_$: MachineState = __regObsToStateVar(this.getHighBay01State(__regObsToDomainObj, __regObsToStateVar), "_highBay01State");
        return val_$;
    }

    private getMachineBox3StateForAngular__CachedResult: MachineState = undefined;
    public getMachineBox3StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox3StateForAngular__CachedResult === undefined) {
            this.getMachineBox3StateForAngular__CachedResult = null;
            this.getMachineBox3StateForAngular__update();
        }
        return this.getMachineBox3StateForAngular__CachedResult;
    }

    public getMachineBox3StateForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox3StateForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox3StateForAngular__update' + this.computeHash([]), () => this.getMachineBox3StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox3StateForAngular__update' + this.computeHash([]), () => this.getMachineBox3StateForAngular__update())
        )).then(__v => this.getMachineBox3StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBox3StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getMachineBox3State(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineBox3PackageLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getHighBay01Label(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineBox3PackageLabelForAngular__CachedResult: string = undefined;
    public getMachineBox3PackageLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox3PackageLabelForAngular__CachedResult === undefined) {
            this.getMachineBox3PackageLabelForAngular__CachedResult = null;
            this.getMachineBox3PackageLabelForAngular__update();
        }
        return this.getMachineBox3PackageLabelForAngular__CachedResult;
    }

    public getMachineBox3PackageLabelForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox3PackageLabelForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox3PackageLabelForAngular__update' + this.computeHash([]), () => this.getMachineBox3PackageLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox3PackageLabelForAngular__update' + this.computeHash([]), () => this.getMachineBox3PackageLabelForAngular__update())
        )).then(__v => this.getMachineBox3PackageLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineBox3PackageLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineBox3PackageLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineBox3PackageColour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getHighBay01Colour(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineBox3PackageColourForAngular__CachedResult: string = undefined;
    public getMachineBox3PackageColourForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox3PackageColourForAngular__CachedResult === undefined) {
            this.getMachineBox3PackageColourForAngular__CachedResult = null;
            this.getMachineBox3PackageColourForAngular__update();
        }
        return this.getMachineBox3PackageColourForAngular__CachedResult;
    }

    public getMachineBox3PackageColourForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox3PackageColourForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox3PackageColourForAngular__update' + this.computeHash([]), () => this.getMachineBox3PackageColourForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox3PackageColourForAngular__update' + this.computeHash([]), () => this.getMachineBox3PackageColourForAngular__update())
        )).then(__v => this.getMachineBox3PackageColourForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineBox3PackageColourForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineBox3PackageColour(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell2A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell2A_3(__regObsToDomainObj, __regObsToStateVar)));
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

    public getGemGridCell4A_4(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell4A_4;
    }

    private getGemGridCell4A_4ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell4A_4ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell4A_4ForAngular__CachedResult === undefined) {
            this.getGemGridCell4A_4ForAngular__CachedResult = null;
            this.getGemGridCell4A_4ForAngular__update();
        }
        return this.getGemGridCell4A_4ForAngular__CachedResult;
    }

    public getGemGridCell4A_4ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell4A_4ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell4A_4ForAngular__update' + this.computeHash([]), () => this.getGemGridCell4A_4ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell4A_4ForAngular__update' + this.computeHash([]), () => this.getGemGridCell4A_4ForAngular__update())
        )).then(__v => this.getGemGridCell4A_4ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell4A_4ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell4A_4(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEdgeE1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "\u2193 E1";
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

    public async getGemGridCell4A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell4A_4(__regObsToDomainObj, __regObsToStateVar)));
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

    public getGemGridCell5A_5(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell5A_5;
    }

    private getGemGridCell5A_5ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell5A_5ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell5A_5ForAngular__CachedResult === undefined) {
            this.getGemGridCell5A_5ForAngular__CachedResult = null;
            this.getGemGridCell5A_5ForAngular__update();
        }
        return this.getGemGridCell5A_5ForAngular__CachedResult;
    }

    public getGemGridCell5A_5ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell5A_5ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell5A_5ForAngular__update' + this.computeHash([]), () => this.getGemGridCell5A_5ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell5A_5ForAngular__update' + this.computeHash([]), () => this.getGemGridCell5A_5ForAngular__update())
        )).then(__v => this.getGemGridCell5A_5ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell5A_5ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell5A_5(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell5B_6(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell5B_6;
    }

    private getGemGridCell5B_6ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell5B_6ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell5B_6ForAngular__CachedResult === undefined) {
            this.getGemGridCell5B_6ForAngular__CachedResult = null;
            this.getGemGridCell5B_6ForAngular__update();
        }
        return this.getGemGridCell5B_6ForAngular__CachedResult;
    }

    public getGemGridCell5B_6ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell5B_6ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell5B_6ForAngular__update' + this.computeHash([]), () => this.getGemGridCell5B_6ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell5B_6ForAngular__update' + this.computeHash([]), () => this.getGemGridCell5B_6ForAngular__update())
        )).then(__v => this.getGemGridCell5B_6ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell5B_6ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell5B_6(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEdgeE6Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "\u2191 E6";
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

    public async getGemGridCell5A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell5A_5(__regObsToDomainObj, __regObsToStateVar)));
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

    public async getGemGridCell5B(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell5B_6(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell5BForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell5BForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell5BForAngular__CachedResult === undefined) {
            this.getGemGridCell5BForAngular__CachedResult = null;
            this.getGemGridCell5BForAngular__update();
        }
        return this.getGemGridCell5BForAngular__CachedResult;
    }

    public getGemGridCell5BForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell5BForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell5BForAngular__update' + this.computeHash([]), () => this.getGemGridCell5BForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell5BForAngular__update' + this.computeHash([]), () => this.getGemGridCell5BForAngular__update())
        )).then(__v => this.getGemGridCell5BForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell5BForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell5B(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell6A_7(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell6A_7;
    }

    private getGemGridCell6A_7ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell6A_7ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell6A_7ForAngular__CachedResult === undefined) {
            this.getGemGridCell6A_7ForAngular__CachedResult = null;
            this.getGemGridCell6A_7ForAngular__update();
        }
        return this.getGemGridCell6A_7ForAngular__CachedResult;
    }

    public getGemGridCell6A_7ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell6A_7ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell6A_7ForAngular__update' + this.computeHash([]), () => this.getGemGridCell6A_7ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell6A_7ForAngular__update' + this.computeHash([]), () => this.getGemGridCell6A_7ForAngular__update())
        )).then(__v => this.getGemGridCell6A_7ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell6A_7ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell6A_7(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getVacuumGripper02Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getVacuumGripper02Colour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public getMachineBox7Name(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "VacuumGripper02";
        return val_$;
    }

    private getMachineBox7NameForAngular__CachedResult: string = undefined;
    public getMachineBox7NameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox7NameForAngular__CachedResult === undefined) {
            this.getMachineBox7NameForAngular__CachedResult = null;
            this.getMachineBox7NameForAngular__update();
        }
        return this.getMachineBox7NameForAngular__CachedResult;
    }

    public getMachineBox7NameForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox7NameForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox7NameForAngular__update' + this.computeHash([]), () => this.getMachineBox7NameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox7NameForAngular__update' + this.computeHash([]), () => this.getMachineBox7NameForAngular__update())
        )).then(__v => this.getMachineBox7NameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBox7NameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineBox7Name(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineBox7State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false){
            return null;
        }
        const val_$: MachineState = __regObsToStateVar(this.getVacuumGripper02State(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper02State");
        return val_$;
    }

    private getMachineBox7StateForAngular__CachedResult: MachineState = undefined;
    public getMachineBox7StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox7StateForAngular__CachedResult === undefined) {
            this.getMachineBox7StateForAngular__CachedResult = null;
            this.getMachineBox7StateForAngular__update();
        }
        return this.getMachineBox7StateForAngular__CachedResult;
    }

    public getMachineBox7StateForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox7StateForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox7StateForAngular__update' + this.computeHash([]), () => this.getMachineBox7StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox7StateForAngular__update' + this.computeHash([]), () => this.getMachineBox7StateForAngular__update())
        )).then(__v => this.getMachineBox7StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBox7StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getMachineBox7State(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineBox7PackageLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getVacuumGripper02Label(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineBox7PackageLabelForAngular__CachedResult: string = undefined;
    public getMachineBox7PackageLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox7PackageLabelForAngular__CachedResult === undefined) {
            this.getMachineBox7PackageLabelForAngular__CachedResult = null;
            this.getMachineBox7PackageLabelForAngular__update();
        }
        return this.getMachineBox7PackageLabelForAngular__CachedResult;
    }

    public getMachineBox7PackageLabelForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox7PackageLabelForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox7PackageLabelForAngular__update' + this.computeHash([]), () => this.getMachineBox7PackageLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox7PackageLabelForAngular__update' + this.computeHash([]), () => this.getMachineBox7PackageLabelForAngular__update())
        )).then(__v => this.getMachineBox7PackageLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineBox7PackageLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineBox7PackageLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineBox7PackageColour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getVacuumGripper02Colour(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineBox7PackageColourForAngular__CachedResult: string = undefined;
    public getMachineBox7PackageColourForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox7PackageColourForAngular__CachedResult === undefined) {
            this.getMachineBox7PackageColourForAngular__CachedResult = null;
            this.getMachineBox7PackageColourForAngular__update();
        }
        return this.getMachineBox7PackageColourForAngular__CachedResult;
    }

    public getMachineBox7PackageColourForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox7PackageColourForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox7PackageColourForAngular__update' + this.computeHash([]), () => this.getMachineBox7PackageColourForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox7PackageColourForAngular__update' + this.computeHash([]), () => this.getMachineBox7PackageColourForAngular__update())
        )).then(__v => this.getMachineBox7PackageColourForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineBox7PackageColourForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineBox7PackageColour(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell6A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell6A_7(__regObsToDomainObj, __regObsToStateVar)));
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

    public getGemGridCell8A_8(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell8A_8;
    }

    private getGemGridCell8A_8ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell8A_8ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell8A_8ForAngular__CachedResult === undefined) {
            this.getGemGridCell8A_8ForAngular__CachedResult = null;
            this.getGemGridCell8A_8ForAngular__update();
        }
        return this.getGemGridCell8A_8ForAngular__CachedResult;
    }

    public getGemGridCell8A_8ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell8A_8ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell8A_8ForAngular__update' + this.computeHash([]), () => this.getGemGridCell8A_8ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell8A_8ForAngular__update' + this.computeHash([]), () => this.getGemGridCell8A_8ForAngular__update())
        )).then(__v => this.getGemGridCell8A_8ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell8A_8ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell8A_8(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEdgeE2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "\u2193 E2";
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

    public async getGemGridCell8A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell8A_8(__regObsToDomainObj, __regObsToStateVar)));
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

    public getGemGridCell9A_9(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell9A_9;
    }

    private getGemGridCell9A_9ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell9A_9ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell9A_9ForAngular__CachedResult === undefined) {
            this.getGemGridCell9A_9ForAngular__CachedResult = null;
            this.getGemGridCell9A_9ForAngular__update();
        }
        return this.getGemGridCell9A_9ForAngular__CachedResult;
    }

    public getGemGridCell9A_9ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell9A_9ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell9A_9ForAngular__update' + this.computeHash([]), () => this.getGemGridCell9A_9ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell9A_9ForAngular__update' + this.computeHash([]), () => this.getGemGridCell9A_9ForAngular__update())
        )).then(__v => this.getGemGridCell9A_9ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell9A_9ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell9A_9(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getConveyorBelt01Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getConveyorBelt01Colour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public getMachineBox10Name(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "ConveyorBelt01";
        return val_$;
    }

    private getMachineBox10NameForAngular__CachedResult: string = undefined;
    public getMachineBox10NameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox10NameForAngular__CachedResult === undefined) {
            this.getMachineBox10NameForAngular__CachedResult = null;
            this.getMachineBox10NameForAngular__update();
        }
        return this.getMachineBox10NameForAngular__CachedResult;
    }

    public getMachineBox10NameForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox10NameForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox10NameForAngular__update' + this.computeHash([]), () => this.getMachineBox10NameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox10NameForAngular__update' + this.computeHash([]), () => this.getMachineBox10NameForAngular__update())
        )).then(__v => this.getMachineBox10NameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBox10NameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineBox10Name(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineBox10State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false){
            return null;
        }
        const val_$: MachineState = __regObsToStateVar(this.getConveyorBelt01State(__regObsToDomainObj, __regObsToStateVar), "_conveyorBelt01State");
        return val_$;
    }

    private getMachineBox10StateForAngular__CachedResult: MachineState = undefined;
    public getMachineBox10StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox10StateForAngular__CachedResult === undefined) {
            this.getMachineBox10StateForAngular__CachedResult = null;
            this.getMachineBox10StateForAngular__update();
        }
        return this.getMachineBox10StateForAngular__CachedResult;
    }

    public getMachineBox10StateForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox10StateForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox10StateForAngular__update' + this.computeHash([]), () => this.getMachineBox10StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox10StateForAngular__update' + this.computeHash([]), () => this.getMachineBox10StateForAngular__update())
        )).then(__v => this.getMachineBox10StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBox10StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getMachineBox10State(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineBox10PackageLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getConveyorBelt01Label(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineBox10PackageLabelForAngular__CachedResult: string = undefined;
    public getMachineBox10PackageLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox10PackageLabelForAngular__CachedResult === undefined) {
            this.getMachineBox10PackageLabelForAngular__CachedResult = null;
            this.getMachineBox10PackageLabelForAngular__update();
        }
        return this.getMachineBox10PackageLabelForAngular__CachedResult;
    }

    public getMachineBox10PackageLabelForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox10PackageLabelForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox10PackageLabelForAngular__update' + this.computeHash([]), () => this.getMachineBox10PackageLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox10PackageLabelForAngular__update' + this.computeHash([]), () => this.getMachineBox10PackageLabelForAngular__update())
        )).then(__v => this.getMachineBox10PackageLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineBox10PackageLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineBox10PackageLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineBox10PackageColour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getConveyorBelt01Colour(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineBox10PackageColourForAngular__CachedResult: string = undefined;
    public getMachineBox10PackageColourForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox10PackageColourForAngular__CachedResult === undefined) {
            this.getMachineBox10PackageColourForAngular__CachedResult = null;
            this.getMachineBox10PackageColourForAngular__update();
        }
        return this.getMachineBox10PackageColourForAngular__CachedResult;
    }

    public getMachineBox10PackageColourForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox10PackageColourForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox10PackageColourForAngular__update' + this.computeHash([]), () => this.getMachineBox10PackageColourForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox10PackageColourForAngular__update' + this.computeHash([]), () => this.getMachineBox10PackageColourForAngular__update())
        )).then(__v => this.getMachineBox10PackageColourForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineBox10PackageColourForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineBox10PackageColour(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell9A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell9A_9(__regObsToDomainObj, __regObsToStateVar)));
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

    public getGemGridCell11A_10(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell11A_10;
    }

    private getGemGridCell11A_10ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell11A_10ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell11A_10ForAngular__CachedResult === undefined) {
            this.getGemGridCell11A_10ForAngular__CachedResult = null;
            this.getGemGridCell11A_10ForAngular__update();
        }
        return this.getGemGridCell11A_10ForAngular__CachedResult;
    }

    public getGemGridCell11A_10ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell11A_10ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell11A_10ForAngular__update' + this.computeHash([]), () => this.getGemGridCell11A_10ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell11A_10ForAngular__update' + this.computeHash([]), () => this.getGemGridCell11A_10ForAngular__update())
        )).then(__v => this.getGemGridCell11A_10ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell11A_10ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell11A_10(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEdgeE3Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "E3 \u2192";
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

    public async getGemGridCell11A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell11A_10(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell11AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell11AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell11AForAngular__CachedResult === undefined) {
            this.getGemGridCell11AForAngular__CachedResult = null;
            this.getGemGridCell11AForAngular__update();
        }
        return this.getGemGridCell11AForAngular__CachedResult;
    }

    public getGemGridCell11AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell11AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell11AForAngular__update' + this.computeHash([]), () => this.getGemGridCell11AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell11AForAngular__update' + this.computeHash([]), () => this.getGemGridCell11AForAngular__update())
        )).then(__v => this.getGemGridCell11AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell11AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell11A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell12A_11(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell12A_11;
    }

    private getGemGridCell12A_11ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell12A_11ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell12A_11ForAngular__CachedResult === undefined) {
            this.getGemGridCell12A_11ForAngular__CachedResult = null;
            this.getGemGridCell12A_11ForAngular__update();
        }
        return this.getGemGridCell12A_11ForAngular__CachedResult;
    }

    public getGemGridCell12A_11ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell12A_11ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell12A_11ForAngular__update' + this.computeHash([]), () => this.getGemGridCell12A_11ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell12A_11ForAngular__update' + this.computeHash([]), () => this.getGemGridCell12A_11ForAngular__update())
        )).then(__v => this.getGemGridCell12A_11ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell12A_11ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell12A_11(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getVacuumGripper01Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getVacuumGripper01Colour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public getMachineBox13Name(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "VacuumGripper01";
        return val_$;
    }

    private getMachineBox13NameForAngular__CachedResult: string = undefined;
    public getMachineBox13NameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox13NameForAngular__CachedResult === undefined) {
            this.getMachineBox13NameForAngular__CachedResult = null;
            this.getMachineBox13NameForAngular__update();
        }
        return this.getMachineBox13NameForAngular__CachedResult;
    }

    public getMachineBox13NameForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox13NameForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox13NameForAngular__update' + this.computeHash([]), () => this.getMachineBox13NameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox13NameForAngular__update' + this.computeHash([]), () => this.getMachineBox13NameForAngular__update())
        )).then(__v => this.getMachineBox13NameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBox13NameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineBox13Name(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineBox13State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false){
            return null;
        }
        const val_$: MachineState = __regObsToStateVar(this.getVacuumGripper01State(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper01State");
        return val_$;
    }

    private getMachineBox13StateForAngular__CachedResult: MachineState = undefined;
    public getMachineBox13StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox13StateForAngular__CachedResult === undefined) {
            this.getMachineBox13StateForAngular__CachedResult = null;
            this.getMachineBox13StateForAngular__update();
        }
        return this.getMachineBox13StateForAngular__CachedResult;
    }

    public getMachineBox13StateForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox13StateForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox13StateForAngular__update' + this.computeHash([]), () => this.getMachineBox13StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox13StateForAngular__update' + this.computeHash([]), () => this.getMachineBox13StateForAngular__update())
        )).then(__v => this.getMachineBox13StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBox13StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getMachineBox13State(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineBox13PackageLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getVacuumGripper01Label(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineBox13PackageLabelForAngular__CachedResult: string = undefined;
    public getMachineBox13PackageLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox13PackageLabelForAngular__CachedResult === undefined) {
            this.getMachineBox13PackageLabelForAngular__CachedResult = null;
            this.getMachineBox13PackageLabelForAngular__update();
        }
        return this.getMachineBox13PackageLabelForAngular__CachedResult;
    }

    public getMachineBox13PackageLabelForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox13PackageLabelForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox13PackageLabelForAngular__update' + this.computeHash([]), () => this.getMachineBox13PackageLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox13PackageLabelForAngular__update' + this.computeHash([]), () => this.getMachineBox13PackageLabelForAngular__update())
        )).then(__v => this.getMachineBox13PackageLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineBox13PackageLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineBox13PackageLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineBox13PackageColour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getVacuumGripper01Colour(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineBox13PackageColourForAngular__CachedResult: string = undefined;
    public getMachineBox13PackageColourForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox13PackageColourForAngular__CachedResult === undefined) {
            this.getMachineBox13PackageColourForAngular__CachedResult = null;
            this.getMachineBox13PackageColourForAngular__update();
        }
        return this.getMachineBox13PackageColourForAngular__CachedResult;
    }

    public getMachineBox13PackageColourForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox13PackageColourForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox13PackageColourForAngular__update' + this.computeHash([]), () => this.getMachineBox13PackageColourForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox13PackageColourForAngular__update' + this.computeHash([]), () => this.getMachineBox13PackageColourForAngular__update())
        )).then(__v => this.getMachineBox13PackageColourForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineBox13PackageColourForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineBox13PackageColour(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell12A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell12A_11(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell12AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell12AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell12AForAngular__CachedResult === undefined) {
            this.getGemGridCell12AForAngular__CachedResult = null;
            this.getGemGridCell12AForAngular__update();
        }
        return this.getGemGridCell12AForAngular__CachedResult;
    }

    public getGemGridCell12AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell12AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell12AForAngular__update' + this.computeHash([]), () => this.getGemGridCell12AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell12AForAngular__update' + this.computeHash([]), () => this.getGemGridCell12AForAngular__update())
        )).then(__v => this.getGemGridCell12AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell12AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell12A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell14A_12(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell14A_12;
    }

    private getGemGridCell14A_12ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell14A_12ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell14A_12ForAngular__CachedResult === undefined) {
            this.getGemGridCell14A_12ForAngular__CachedResult = null;
            this.getGemGridCell14A_12ForAngular__update();
        }
        return this.getGemGridCell14A_12ForAngular__CachedResult;
    }

    public getGemGridCell14A_12ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell14A_12ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell14A_12ForAngular__update' + this.computeHash([]), () => this.getGemGridCell14A_12ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell14A_12ForAngular__update' + this.computeHash([]), () => this.getGemGridCell14A_12ForAngular__update())
        )).then(__v => this.getGemGridCell14A_12ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell14A_12ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell14A_12(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEdgeE4E5Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "\u2193 E4    \u2191 E5";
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

    public async getGemGridCell14A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell14A_12(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell14AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell14AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell14AForAngular__CachedResult === undefined) {
            this.getGemGridCell14AForAngular__CachedResult = null;
            this.getGemGridCell14AForAngular__update();
        }
        return this.getGemGridCell14AForAngular__CachedResult;
    }

    public getGemGridCell14AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell14AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell14AForAngular__update' + this.computeHash([]), () => this.getGemGridCell14AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell14AForAngular__update' + this.computeHash([]), () => this.getGemGridCell14AForAngular__update())
        )).then(__v => this.getGemGridCell14AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell14AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell14A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell15A_13(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell15A_13;
    }

    private getGemGridCell15A_13ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell15A_13ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell15A_13ForAngular__CachedResult === undefined) {
            this.getGemGridCell15A_13ForAngular__CachedResult = null;
            this.getGemGridCell15A_13ForAngular__update();
        }
        return this.getGemGridCell15A_13ForAngular__CachedResult;
    }

    public getGemGridCell15A_13ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell15A_13ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell15A_13ForAngular__update' + this.computeHash([]), () => this.getGemGridCell15A_13ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell15A_13ForAngular__update' + this.computeHash([]), () => this.getGemGridCell15A_13ForAngular__update())
        )).then(__v => this.getGemGridCell15A_13ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell15A_13ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell15A_13(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getMultiProcessing01Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getMultiProcessing01Colour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public getMachineBox16Name(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "MultiProcessing01";
        return val_$;
    }

    private getMachineBox16NameForAngular__CachedResult: string = undefined;
    public getMachineBox16NameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox16NameForAngular__CachedResult === undefined) {
            this.getMachineBox16NameForAngular__CachedResult = null;
            this.getMachineBox16NameForAngular__update();
        }
        return this.getMachineBox16NameForAngular__CachedResult;
    }

    public getMachineBox16NameForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox16NameForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox16NameForAngular__update' + this.computeHash([]), () => this.getMachineBox16NameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox16NameForAngular__update' + this.computeHash([]), () => this.getMachineBox16NameForAngular__update())
        )).then(__v => this.getMachineBox16NameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBox16NameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineBox16Name(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineBox16State(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (false){
            return null;
        }
        const val_$: MachineState = __regObsToStateVar(this.getMultiProcessing01State(__regObsToDomainObj, __regObsToStateVar), "_multiProcessing01State");
        return val_$;
    }

    private getMachineBox16StateForAngular__CachedResult: MachineState = undefined;
    public getMachineBox16StateForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox16StateForAngular__CachedResult === undefined) {
            this.getMachineBox16StateForAngular__CachedResult = null;
            this.getMachineBox16StateForAngular__update();
        }
        return this.getMachineBox16StateForAngular__CachedResult;
    }

    public getMachineBox16StateForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox16StateForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox16StateForAngular__update' + this.computeHash([]), () => this.getMachineBox16StateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox16StateForAngular__update' + this.computeHash([]), () => this.getMachineBox16StateForAngular__update())
        )).then(__v => this.getMachineBox16StateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBox16StateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this.getMachineBox16State(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineBox16PackageLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getMultiProcessing01Label(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineBox16PackageLabelForAngular__CachedResult: string = undefined;
    public getMachineBox16PackageLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox16PackageLabelForAngular__CachedResult === undefined) {
            this.getMachineBox16PackageLabelForAngular__CachedResult = null;
            this.getMachineBox16PackageLabelForAngular__update();
        }
        return this.getMachineBox16PackageLabelForAngular__CachedResult;
    }

    public getMachineBox16PackageLabelForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox16PackageLabelForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox16PackageLabelForAngular__update' + this.computeHash([]), () => this.getMachineBox16PackageLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox16PackageLabelForAngular__update' + this.computeHash([]), () => this.getMachineBox16PackageLabelForAngular__update())
        )).then(__v => this.getMachineBox16PackageLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineBox16PackageLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineBox16PackageLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineBox16PackageColour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getMultiProcessing01Colour(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineBox16PackageColourForAngular__CachedResult: string = undefined;
    public getMachineBox16PackageColourForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBox16PackageColourForAngular__CachedResult === undefined) {
            this.getMachineBox16PackageColourForAngular__CachedResult = null;
            this.getMachineBox16PackageColourForAngular__update();
        }
        return this.getMachineBox16PackageColourForAngular__CachedResult;
    }

    public getMachineBox16PackageColourForAngular__update(): void {
        
        Promise.resolve(this.getMachineBox16PackageColourForAngular(
            this.createDomainObserverRegisterFunction('getMachineBox16PackageColourForAngular__update' + this.computeHash([]), () => this.getMachineBox16PackageColourForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBox16PackageColourForAngular__update' + this.computeHash([]), () => this.getMachineBox16PackageColourForAngular__update())
        )).then(__v => this.getMachineBox16PackageColourForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineBox16PackageColourForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMachineBox16PackageColour(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell15A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell15A_13(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell15AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell15AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell15AForAngular__CachedResult === undefined) {
            this.getGemGridCell15AForAngular__CachedResult = null;
            this.getGemGridCell15AForAngular__update();
        }
        return this.getGemGridCell15AForAngular__CachedResult;
    }

    public getGemGridCell15AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell15AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell15AForAngular__update' + this.computeHash([]), () => this.getGemGridCell15AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell15AForAngular__update' + this.computeHash([]), () => this.getGemGridCell15AForAngular__update())
        )).then(__v => this.getGemGridCell15AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell15AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell15A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getSchematicGridX(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        const val_$: Array<string> = (await GemListUtil.toArraySync(await this.getSchematicGridX_0(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSchematicGridXForAngular__CachedResult: Array<string> = undefined;
    public getSchematicGridXForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicGridXForAngular__CachedResult === undefined) {
            this.getSchematicGridXForAngular__CachedResult = null;
            this.getSchematicGridXForAngular__update();
        }
        return this.getSchematicGridXForAngular__CachedResult;
    }

    public getSchematicGridXForAngular__update(): void {
        
        Promise.resolve(this.getSchematicGridXForAngular(
            this.createDomainObserverRegisterFunction('getSchematicGridXForAngular__update' + this.computeHash([]), () => this.getSchematicGridXForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicGridXForAngular__update' + this.computeHash([]), () => this.getSchematicGridXForAngular__update())
        )).then(__v => this.getSchematicGridXForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchematicGridXForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSchematicGridX(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getSchematicGridY(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        const val_$: Array<string> = (await GemListUtil.toArraySync(await this.getSchematicGridY_1(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSchematicGridYForAngular__CachedResult: Array<string> = undefined;
    public getSchematicGridYForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicGridYForAngular__CachedResult === undefined) {
            this.getSchematicGridYForAngular__CachedResult = null;
            this.getSchematicGridYForAngular__update();
        }
        return this.getSchematicGridYForAngular__CachedResult;
    }

    public getSchematicGridYForAngular__update(): void {
        
        Promise.resolve(this.getSchematicGridYForAngular(
            this.createDomainObserverRegisterFunction('getSchematicGridYForAngular__update' + this.computeHash([]), () => this.getSchematicGridYForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicGridYForAngular__update' + this.computeHash([]), () => this.getSchematicGridYForAngular__update())
        )).then(__v => this.getSchematicGridYForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchematicGridYForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSchematicGridY(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSchematicGridRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getSchematicGridRowGapForAngular__CachedResult: string = undefined;
    public getSchematicGridRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicGridRowGapForAngular__CachedResult === undefined) {
            this.getSchematicGridRowGapForAngular__CachedResult = null;
            this.getSchematicGridRowGapForAngular__update();
        }
        return this.getSchematicGridRowGapForAngular__CachedResult;
    }

    public getSchematicGridRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSchematicGridRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSchematicGridRowGapForAngular__update' + this.computeHash([]), () => this.getSchematicGridRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicGridRowGapForAngular__update' + this.computeHash([]), () => this.getSchematicGridRowGapForAngular__update())
        )).then(__v => this.getSchematicGridRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchematicGridRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchematicGridRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchematicGridColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getSchematicGridColGapForAngular__CachedResult: string = undefined;
    public getSchematicGridColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicGridColGapForAngular__CachedResult === undefined) {
            this.getSchematicGridColGapForAngular__CachedResult = null;
            this.getSchematicGridColGapForAngular__update();
        }
        return this.getSchematicGridColGapForAngular__CachedResult;
    }

    public getSchematicGridColGapForAngular__update(): void {
        
        Promise.resolve(this.getSchematicGridColGapForAngular(
            this.createDomainObserverRegisterFunction('getSchematicGridColGapForAngular__update' + this.computeHash([]), () => this.getSchematicGridColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicGridColGapForAngular__update' + this.computeHash([]), () => this.getSchematicGridColGapForAngular__update())
        )).then(__v => this.getSchematicGridColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchematicGridColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchematicGridColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public async hasLegend(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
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

    public async getGuard17Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.hasLegend(__regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard17ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard17ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard17ConditionForAngular__CachedResult === undefined) {
            this.getGuard17ConditionForAngular__CachedResult = null;
            this.getGuard17ConditionForAngular__update();
        }
        return this.getGuard17ConditionForAngular__CachedResult;
    }

    public getGuard17ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard17ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard17ConditionForAngular__update' + this.computeHash([]), () => this.getGuard17ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard17ConditionForAngular__update' + this.computeHash([]), () => this.getGuard17ConditionForAngular__update())
        )).then(__v => this.getGuard17ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGuard17ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard17Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getLegendLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getLegendEntryValue(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = line;
        return val_$;
    }

    private getLegendEntryValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getLegendEntryValueForAngular__ChangeDetection(line: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLegendEntryValueForAngular__CachedResult.get([line]) === undefined) {
            this.getLegendEntryValueForAngular__CachedResult.set([line], null);
            this.getLegendEntryValueForAngular__update(line);
        }
        return this.getLegendEntryValueForAngular__CachedResult.get([line]);
    }

    public getLegendEntryValueForAngular__update(line: string): void {
        
        Promise.resolve(this.getLegendEntryValueForAngular(line,
            this.createDomainObserverRegisterFunction('getLegendEntryValueForAngular__update' + this.computeHash([line]), () => this.getLegendEntryValueForAngular__update(line)),
            this.createStateVarObserverRegisterFunction('getLegendEntryValueForAngular__update' + this.computeHash([line]), () => this.getLegendEntryValueForAngular__update(line))
        )).then(__v => this.getLegendEntryValueForAngular__CachedResult.set([line], __v === undefined ? null : __v));
    }

    /*private*/ getLegendEntryValueForAngular(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLegendEntryValue(line, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt18Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getLegendLines(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt18IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt18IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt18IterableForAngular__CachedResult === undefined) {
            this.getIt18IterableForAngular__CachedResult = null;
            this.getIt18IterableForAngular__update();
        }
        return this.getIt18IterableForAngular__CachedResult;
    }

    public getIt18IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt18IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt18IterableForAngular__update' + this.computeHash([]), () => this.getIt18IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt18IterableForAngular__update' + this.computeHash([]), () => this.getIt18IterableForAngular__update())
        )).then(__v => this.getIt18IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt18IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt18Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLegendEntriesHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLegendEntriesHeightForAngular__CachedResult: string = undefined;
    public getLegendEntriesHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLegendEntriesHeightForAngular__CachedResult === undefined) {
            this.getLegendEntriesHeightForAngular__CachedResult = null;
            this.getLegendEntriesHeightForAngular__update();
        }
        return this.getLegendEntriesHeightForAngular__CachedResult;
    }

    public getLegendEntriesHeightForAngular__update(): void {
        
        Promise.resolve(this.getLegendEntriesHeightForAngular(
            this.createDomainObserverRegisterFunction('getLegendEntriesHeightForAngular__update' + this.computeHash([]), () => this.getLegendEntriesHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLegendEntriesHeightForAngular__update' + this.computeHash([]), () => this.getLegendEntriesHeightForAngular__update())
        )).then(__v => this.getLegendEntriesHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLegendEntriesHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLegendEntriesHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLegendColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLegendColumnHeightForAngular__CachedResult: string = undefined;
    public getLegendColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLegendColumnHeightForAngular__CachedResult === undefined) {
            this.getLegendColumnHeightForAngular__CachedResult = null;
            this.getLegendColumnHeightForAngular__update();
        }
        return this.getLegendColumnHeightForAngular__CachedResult;
    }

    public getLegendColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getLegendColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getLegendColumnHeightForAngular__update' + this.computeHash([]), () => this.getLegendColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLegendColumnHeightForAngular__update' + this.computeHash([]), () => this.getLegendColumnHeightForAngular__update())
        )).then(__v => this.getLegendColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLegendColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLegendColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchematicRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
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

    async initIt18Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getLegendLines()));
            for(let index = 0; index < array.length; index++) {
                let line = array[index];
                {
                }
            }
        }
    }

    async initGemGridCell15A_13() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(7)>0);
        this.gemGridCell15A_13 = tmp_$;
        await this.initIt18Iterable();
    }

    async initGemGridCell14A_12() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(6)>0);
        this.gemGridCell14A_12 = tmp_$;
        await this.initGemGridCell15A_13();
    }

    async initGemGridCell12A_11() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(5)>0);
        this.gemGridCell12A_11 = tmp_$;
        await this.initGemGridCell14A_12();
    }

    async initGemGridCell11A_10() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(2)>0);
        /* add */(tmp_$.push(5)>0);
        this.gemGridCell11A_10 = tmp_$;
        await this.initGemGridCell12A_11();
    }

    async initGemGridCell9A_9() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(5)>0);
        this.gemGridCell9A_9 = tmp_$;
        await this.initGemGridCell11A_10();
    }

    async initGemGridCell8A_8() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(4)>0);
        this.gemGridCell8A_8 = tmp_$;
        await this.initGemGridCell9A_9();
    }

    async initGemGridCell6A_7() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(3)>0);
        this.gemGridCell6A_7 = tmp_$;
        await this.initGemGridCell8A_8();
    }

    async initGemGridCell5B_6() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(4)>0);
        this.gemGridCell5B_6 = tmp_$;
        await this.initGemGridCell6A_7();
    }

    async initGemGridCell5A_5() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(2)>0);
        this.gemGridCell5A_5 = tmp_$;
        await this.initGemGridCell5B_6();
    }

    async initGemGridCell4A_4() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(2)>0);
        this.gemGridCell4A_4 = tmp_$;
        await this.initGemGridCell5A_5();
    }

    async initGemGridCell2A_3() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell2A_3 = tmp_$;
        await this.initGemGridCell4A_4();
    }

    async initGemGridCell0A_2() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell0A_2 = tmp_$;
        await this.initGemGridCell2A_3();
    }

    async initSchematicGridY_1() {
        const tmp_$: Array<string> = <any>([]);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        this.schematicGridY_1 = tmp_$;
        await this.initGemGridCell0A_2();
    }

    async initSchematicGridX_0() {
        const tmp_$: Array<string> = <any>([]);
        /* add */(tmp_$.push("13rem")>0);
        /* add */(tmp_$.push("6rem")>0);
        /* add */(tmp_$.push("13rem")>0);
        this.schematicGridX_0 = tmp_$;
        await this.initSchematicGridY_1();
    }

    async initSimPackages() {
        if (!this._simPackagesSetExternally){
            this.setSimPackagesInternal((await GemListUtil.toArraySync((await FtdtManager.getSimPackageList()))));
        }
        await this.initSchematicGridX_0();
    }

    async initHighBay01State() {
        if (!this._highBay01StateSetExternally){
        }
        await this.initSimPackages();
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



