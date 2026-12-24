/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class VacuumGripperDetailsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = VacuumGripperDetailsTOP.nextId++;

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
            let hash: number = VacuumGripperDetailsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.common.VacuumGripperDetails" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.common.VacuumGripperDetails" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _gripper: MonitoringVacuumGripper;

    _gripperSetExternally: boolean;

    public gui_common_VacuumGripperDetails_gripper_RoutingId: number;

    public constructor() {
        if (this._gripper === undefined) { this._gripper = null; }
        this._gripperSetExternally = false;
        if (this.gui_common_VacuumGripperDetails_gripper_RoutingId === undefined) { this.gui_common_VacuumGripperDetails_gripper_RoutingId = null; }
    }

    public getGripper(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringVacuumGripper {
        return this._gripper;
    }

    private getGripperForAngular__CachedResult: MonitoringVacuumGripper = undefined;
    public getGripperForAngular__ChangeDetection(): MonitoringVacuumGripper {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperForAngular__CachedResult === undefined) {
            this.getGripperForAngular__CachedResult = null;
            this.getGripperForAngular__update();
        }
        return this.getGripperForAngular__CachedResult;
    }

    public getGripperForAngular__update(): void {
        
        Promise.resolve(this.getGripperForAngular(
            this.createDomainObserverRegisterFunction('getGripperForAngular__update' + this.computeHash([]), () => this.getGripperForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperForAngular__update' + this.computeHash([]), () => this.getGripperForAngular__update())
        )).then(__v => this.getGripperForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringVacuumGripper {
        return __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper"));
    }

    public notifyGripperObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_gripper", "gui.common.VacuumGripperDetails" + this.uniqueIdentifier);
        this.getGripperForAngular__update();
    }

    public setGripper(val: MonitoringVacuumGripper) {
        this._gripperSetExternally = true;
        this._gripper = val;
        this.notifyGripperObservers();
    }

    setGripperInternal(val: MonitoringVacuumGripper) {
        this._gripper = val;
    }

    public getGemText0Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Vertical movement";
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

    public vertical(val_$_$0: boolean, val_$_$1: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getVerticalValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")) == null || __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")) == null){
            return null;
        }
        const val_$: string = this.vertical(__regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")).isActVerticalUp(), __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")).isActVerticalDown(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getVerticalValueValueForAngular__CachedResult: string = undefined;
    public getVerticalValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerticalValueValueForAngular__CachedResult === undefined) {
            this.getVerticalValueValueForAngular__CachedResult = null;
            this.getVerticalValueValueForAngular__update();
        }
        return this.getVerticalValueValueForAngular__CachedResult;
    }

    public getVerticalValueValueForAngular__update(): void {
        
        Promise.resolve(this.getVerticalValueValueForAngular(
            this.createDomainObserverRegisterFunction('getVerticalValueValueForAngular__update' + this.computeHash([]), () => this.getVerticalValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerticalValueValueForAngular__update' + this.computeHash([]), () => this.getVerticalValueValueForAngular__update())
        )).then(__v => this.getVerticalValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVerticalValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVerticalValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Rotation movement";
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

    public turning(val_$_$0: boolean, val_$_$1: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getTurningValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")) == null || __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")) == null){
            return null;
        }
        const val_$: string = this.turning(__regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")).isActRotRight(), __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")).isActRotLeft(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTurningValueValueForAngular__CachedResult: string = undefined;
    public getTurningValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTurningValueValueForAngular__CachedResult === undefined) {
            this.getTurningValueValueForAngular__CachedResult = null;
            this.getTurningValueValueForAngular__update();
        }
        return this.getTurningValueValueForAngular__CachedResult;
    }

    public getTurningValueValueForAngular__update(): void {
        
        Promise.resolve(this.getTurningValueValueForAngular(
            this.createDomainObserverRegisterFunction('getTurningValueValueForAngular__update' + this.computeHash([]), () => this.getTurningValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTurningValueValueForAngular__update' + this.computeHash([]), () => this.getTurningValueValueForAngular__update())
        )).then(__v => this.getTurningValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTurningValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTurningValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Arm movement";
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

    public arm(val_$_$0: boolean, val_$_$1: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getArmValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")) == null || __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")) == null){
            return null;
        }
        const val_$: string = this.arm(__regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")).isActArmOut(), __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")).isActArmIn(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getArmValueValueForAngular__CachedResult: string = undefined;
    public getArmValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getArmValueValueForAngular__CachedResult === undefined) {
            this.getArmValueValueForAngular__CachedResult = null;
            this.getArmValueValueForAngular__update();
        }
        return this.getArmValueValueForAngular__CachedResult;
    }

    public getArmValueValueForAngular__update(): void {
        
        Promise.resolve(this.getArmValueValueForAngular(
            this.createDomainObserverRegisterFunction('getArmValueValueForAngular__update' + this.computeHash([]), () => this.getArmValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getArmValueValueForAngular__update' + this.computeHash([]), () => this.getArmValueValueForAngular__update())
        )).then(__v => this.getArmValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getArmValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getArmValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText3Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Compressor on";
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

    public yesNo(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getCompressorOnValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")).isCompressorOn(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCompressorOnValueValueForAngular__CachedResult: string = undefined;
    public getCompressorOnValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCompressorOnValueValueForAngular__CachedResult === undefined) {
            this.getCompressorOnValueValueForAngular__CachedResult = null;
            this.getCompressorOnValueValueForAngular__update();
        }
        return this.getCompressorOnValueValueForAngular__CachedResult;
    }

    public getCompressorOnValueValueForAngular__update(): void {
        
        Promise.resolve(this.getCompressorOnValueValueForAngular(
            this.createDomainObserverRegisterFunction('getCompressorOnValueValueForAngular__update' + this.computeHash([]), () => this.getCompressorOnValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCompressorOnValueValueForAngular__update' + this.computeHash([]), () => this.getCompressorOnValueValueForAngular__update())
        )).then(__v => this.getCompressorOnValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCompressorOnValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCompressorOnValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText4Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Valve open";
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

    public getValveValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")).isValve(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getValveValueValueForAngular__CachedResult: string = undefined;
    public getValveValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getValveValueValueForAngular__CachedResult === undefined) {
            this.getValveValueValueForAngular__CachedResult = null;
            this.getValveValueValueForAngular__update();
        }
        return this.getValveValueValueForAngular__CachedResult;
    }

    public getValveValueValueForAngular__update(): void {
        
        Promise.resolve(this.getValveValueValueForAngular(
            this.createDomainObserverRegisterFunction('getValveValueValueForAngular__update' + this.computeHash([]), () => this.getValveValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getValveValueValueForAngular__update' + this.computeHash([]), () => this.getValveValueValueForAngular__update())
        )).then(__v => this.getValveValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getValveValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getValveValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText5Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Rotation";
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

    public degrees(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getRotationValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")) == null){
            return null;
        }
        const val_$: string = this.degrees(__regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")).getRotation(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRotationValueValueForAngular__CachedResult: string = undefined;
    public getRotationValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRotationValueValueForAngular__CachedResult === undefined) {
            this.getRotationValueValueForAngular__CachedResult = null;
            this.getRotationValueValueForAngular__update();
        }
        return this.getRotationValueValueForAngular__CachedResult;
    }

    public getRotationValueValueForAngular__update(): void {
        
        Promise.resolve(this.getRotationValueValueForAngular(
            this.createDomainObserverRegisterFunction('getRotationValueValueForAngular__update' + this.computeHash([]), () => this.getRotationValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRotationValueValueForAngular__update' + this.computeHash([]), () => this.getRotationValueValueForAngular__update())
        )).then(__v => this.getRotationValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRotationValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRotationValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText6Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Height";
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

    public millimetres(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getHeightValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")) == null){
            return null;
        }
        const val_$: string = this.millimetres(__regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")).getHeight(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHeightValueValueForAngular__CachedResult: string = undefined;
    public getHeightValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeightValueValueForAngular__CachedResult === undefined) {
            this.getHeightValueValueForAngular__CachedResult = null;
            this.getHeightValueValueForAngular__update();
        }
        return this.getHeightValueValueForAngular__CachedResult;
    }

    public getHeightValueValueForAngular__update(): void {
        
        Promise.resolve(this.getHeightValueValueForAngular(
            this.createDomainObserverRegisterFunction('getHeightValueValueForAngular__update' + this.computeHash([]), () => this.getHeightValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeightValueValueForAngular__update' + this.computeHash([]), () => this.getHeightValueValueForAngular__update())
        )).then(__v => this.getHeightValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeightValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeightValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText7Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Forward";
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

    public getForwardValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")) == null){
            return null;
        }
        const val_$: string = this.millimetres(__regObsToDomainObj(__regObsToStateVar(this.getGripper(__regObsToDomainObj, __regObsToStateVar), "_gripper")).getForward(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getForwardValueValueForAngular__CachedResult: string = undefined;
    public getForwardValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getForwardValueValueForAngular__CachedResult === undefined) {
            this.getForwardValueValueForAngular__CachedResult = null;
            this.getForwardValueValueForAngular__update();
        }
        return this.getForwardValueValueForAngular__CachedResult;
    }

    public getForwardValueValueForAngular__update(): void {
        
        Promise.resolve(this.getForwardValueValueForAngular(
            this.createDomainObserverRegisterFunction('getForwardValueValueForAngular__update' + this.computeHash([]), () => this.getForwardValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getForwardValueValueForAngular__update' + this.computeHash([]), () => this.getForwardValueValueForAngular__update())
        )).then(__v => this.getForwardValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getForwardValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getForwardValueValue(__regObsToDomainObj, __regObsToStateVar);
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

    async initGripper() {
        if (!this._gripperSetExternally){
            if (this.gui_common_VacuumGripperDetails_gripper_RoutingId != null){
                this.setGripperInternal((await DtpsManager.getMonitoringVacuumGripperSure(this.gui_common_VacuumGripperDetails_gripper_RoutingId)));
            } else {
                this.setGripperInternal((await DtpsManager.monitoringVacuumGripperBuilder()));
            }
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initGripper();
    }

    public destroy() {
    }
}
VacuumGripperDetailsTOP["__class"] = "gui.common.VacuumGripperDetailsTOP";



