/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { VacuumGripperData } from 'ftdt/VacuumGripperData';
import { StringHelper } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { JavaUtilUtils } from '@umlp/commonj2ts';

export class VacuumGripperSnapshot extends VacuumGripperData implements GemIdentifiable, GemBuildable {
    vacuumGripperSnapshotObservers: IUMLPList<VacuumGripperSnapshotObserver>;

    _rotation: number;

    _height: number;

    _forward: number;

    _machineName: string;

    _state: MachineState;

    _timestamp: Date;

    constructor() {
        super();
        this.vacuumGripperSnapshotObservers = <any>(new UMLPArrayList());
        this._rotation = 0.0;
        this._height = 0;
        this._forward = 0;
        if (this._machineName === undefined) { this._machineName = null; }
        this._state = MachineState.IDLE;
        if (this._timestamp === undefined) { this._timestamp = null; }
    }

    public async addObserver$ftdt_VacuumGripperSnapshotObserver(o: VacuumGripperSnapshotObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on VacuumGripperSnapshot with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await super.addObserver$ftdt_VacuumGripperDataObserver(o);
        await this.vacuumGripperSnapshotObservers.add(o);
    }

    public async addObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.VacuumGripperSnapshotObserver") >= 0)) || o === null)) {
            return <any>await this.addObserver$ftdt_VacuumGripperSnapshotObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.VacuumGripperDataObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else throw new Error('invalid overload');
    }

    public async removeObserver$ftdt_VacuumGripperSnapshotObserver(o: VacuumGripperSnapshotObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on VacuumGripperSnapshot with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.vacuumGripperSnapshotObservers.removeElement(o);
    }

    public async removeObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.VacuumGripperSnapshotObserver") >= 0)) || o === null)) {
            return <any>await this.removeObserver$ftdt_VacuumGripperSnapshotObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.VacuumGripperDataObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else throw new Error('invalid overload');
    }

    public async containsObserver$ftdt_VacuumGripperSnapshotObserver(o: VacuumGripperSnapshotObserver): Promise<boolean> {
        return await this.vacuumGripperSnapshotObservers.contains(o);
    }

    public async containsObserver(o?: any): Promise<boolean> {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.VacuumGripperSnapshotObserver") >= 0)) || o === null)) {
            return <any>await this.containsObserver$ftdt_VacuumGripperSnapshotObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.VacuumGripperDataObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else throw new Error('invalid overload');
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>VacuumGripperSnapshot){
            const vacuumGripperSnapshot: VacuumGripperSnapshot = <VacuumGripperSnapshot>o;
            return (this.getGemId() === vacuumGripperSnapshot.getGemId()) && (this._rotation === vacuumGripperSnapshot.getRotation()) && (this._height === vacuumGripperSnapshot.getHeight()) && (this._forward === vacuumGripperSnapshot.getForward()) && /* equals */JavaUtilUtils.equalsSync(this._machineName, vacuumGripperSnapshot._machineName) && /* equals */JavaUtilUtils.equalsSync(this._state, vacuumGripperSnapshot._state) && /* equals */((a, b) => { return a.getTime() === b.getTime(); }) (this._timestamp, vacuumGripperSnapshot._timestamp) && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getRotation(): number {
        return this._rotation;
    }

    public async setRotation$java_lang_Double(_rotation: number) {
        await this.setRotation$java_lang_Double$umlp_backendrte_common_NotificationScope(_rotation, NotificationScope.ALL);
    }

    public async setRotation$java_lang_Double$umlp_backendrte_common_NotificationScope(_rotation: number, scope: NotificationScope) {
        const oldValue: number = this._rotation;
        this._rotation = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_rotation));
        this.setRotationPresent(true);
        this.checkRotation();
        this.vacuumGripperSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRotation(<VacuumGripperSnapshot><unknown>this, oldValue, _rotation, scope)
        })(oldValue));
    }

    public async setRotation(_rotation?: any, scope?: any) {
        if (((typeof _rotation === 'number') || _rotation === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRotation$java_lang_Double$umlp_backendrte_common_NotificationScope(_rotation, scope);
        } else if (((typeof _rotation === 'number') || _rotation === null) && scope === undefined) {
            return <any>await this.setRotation$java_lang_Double(_rotation);
        } else throw new Error('invalid overload');
    }

    public setRotationPresent(val: boolean) {
    }

    public getHeight(): number {
        return this._height;
    }

    public async setHeight$java_lang_Integer(_height: number) {
        await this.setHeight$java_lang_Integer$umlp_backendrte_common_NotificationScope(_height, NotificationScope.ALL);
    }

    public async setHeight$java_lang_Integer$umlp_backendrte_common_NotificationScope(_height: number, scope: NotificationScope) {
        const oldValue: number = this._height;
        this._height = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_height));
        this.setHeightPresent(true);
        this.checkHeight();
        this.vacuumGripperSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetHeight(<VacuumGripperSnapshot><unknown>this, oldValue, _height, scope)
        })(oldValue));
    }

    public async setHeight(_height?: any, scope?: any) {
        if (((typeof _height === 'number') || _height === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setHeight$java_lang_Integer$umlp_backendrte_common_NotificationScope(_height, scope);
        } else if (((typeof _height === 'number') || _height === null) && scope === undefined) {
            return <any>await this.setHeight$java_lang_Integer(_height);
        } else throw new Error('invalid overload');
    }

    public setHeightPresent(val: boolean) {
    }

    public getForward(): number {
        return this._forward;
    }

    public async setForward$java_lang_Integer(_forward: number) {
        await this.setForward$java_lang_Integer$umlp_backendrte_common_NotificationScope(_forward, NotificationScope.ALL);
    }

    public async setForward$java_lang_Integer$umlp_backendrte_common_NotificationScope(_forward: number, scope: NotificationScope) {
        const oldValue: number = this._forward;
        this._forward = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_forward));
        this.setForwardPresent(true);
        this.checkForward();
        this.vacuumGripperSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetForward(<VacuumGripperSnapshot><unknown>this, oldValue, _forward, scope)
        })(oldValue));
    }

    public async setForward(_forward?: any, scope?: any) {
        if (((typeof _forward === 'number') || _forward === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setForward$java_lang_Integer$umlp_backendrte_common_NotificationScope(_forward, scope);
        } else if (((typeof _forward === 'number') || _forward === null) && scope === undefined) {
            return <any>await this.setForward$java_lang_Integer(_forward);
        } else throw new Error('invalid overload');
    }

    public setForwardPresent(val: boolean) {
    }

    public getMachineName(): string {
        return this._machineName;
    }

    public async setMachineName$java_lang_String(_machineName: string) {
        await this.setMachineName$java_lang_String$umlp_backendrte_common_NotificationScope(_machineName, NotificationScope.ALL);
    }

    public async setMachineName$java_lang_String$umlp_backendrte_common_NotificationScope(_machineName: string, scope: NotificationScope) {
        const oldValue: string = this._machineName;
        this._machineName = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_machineName));
        this.setMachineNamePresent(true);
        this.checkMachineName();
        this.vacuumGripperSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachineName(<VacuumGripperSnapshot><unknown>this, oldValue, _machineName, scope)
        })(oldValue));
    }

    public async setMachineName(_machineName?: any, scope?: any) {
        if (((typeof _machineName === 'string') || _machineName === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setMachineName$java_lang_String$umlp_backendrte_common_NotificationScope(_machineName, scope);
        } else if (((typeof _machineName === 'string') || _machineName === null) && scope === undefined) {
            return <any>await this.setMachineName$java_lang_String(_machineName);
        } else throw new Error('invalid overload');
    }

    public setMachineNamePresent(val: boolean) {
    }

    public getState(): MachineState {
        return this._state;
    }

    public async setState$ftdt_MachineState(_state: MachineState) {
        await this.setState$ftdt_MachineState$umlp_backendrte_common_NotificationScope(_state, NotificationScope.ALL);
    }

    public async setState$ftdt_MachineState$umlp_backendrte_common_NotificationScope(_state: MachineState, scope: NotificationScope) {
        const oldValue: MachineState = this._state;
        this._state = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_state));
        this.setStatePresent(true);
        this.checkState();
        this.vacuumGripperSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetState(<VacuumGripperSnapshot><unknown>this, oldValue, _state, scope)
        })(oldValue));
    }

    public async setState(_state?: any, scope?: any) {
        if (((typeof _state === 'number') || _state === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setState$ftdt_MachineState$umlp_backendrte_common_NotificationScope(_state, scope);
        } else if (((typeof _state === 'number') || _state === null) && scope === undefined) {
            return <any>await this.setState$ftdt_MachineState(_state);
        } else throw new Error('invalid overload');
    }

    public setStatePresent(val: boolean) {
    }

    public getTimestamp(): Date {
        return this._timestamp;
    }

    public async setTimestamp$java_time_LocalDateTime(_timestamp: Date) {
        await this.setTimestamp$java_time_LocalDateTime$umlp_backendrte_common_NotificationScope(_timestamp, NotificationScope.ALL);
    }

    public async setTimestamp$java_time_LocalDateTime$umlp_backendrte_common_NotificationScope(_timestamp: Date, scope: NotificationScope) {
        const oldValue: Date = this._timestamp;
        this._timestamp = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_timestamp));
        this.setTimestampPresent(true);
        this.checkTimestamp();
        this.vacuumGripperSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTimestamp(<VacuumGripperSnapshot><unknown>this, oldValue, _timestamp, scope)
        })(oldValue));
    }

    public async setTimestamp(_timestamp?: any, scope?: any) {
        if (((_timestamp != null && _timestamp instanceof <any>Date) || _timestamp === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTimestamp$java_time_LocalDateTime$umlp_backendrte_common_NotificationScope(_timestamp, scope);
        } else if (((_timestamp != null && _timestamp instanceof <any>Date) || _timestamp === null) && scope === undefined) {
            return <any>await this.setTimestamp$java_time_LocalDateTime(_timestamp);
        } else throw new Error('invalid overload');
    }

    public setTimestampPresent(val: boolean) {
    }

    checkRotation(): boolean {
        let res: boolean = true;
        if (this._rotation == null){
            res = false;
            VacuumGripperSnapshotErrorCollector.reportRotationInvalid(<VacuumGripperSnapshot><unknown>this);
        }
        return res;
    }

    checkHeight(): boolean {
        let res: boolean = true;
        if (this._height == null){
            res = false;
            VacuumGripperSnapshotErrorCollector.reportHeightInvalid(<VacuumGripperSnapshot><unknown>this);
        }
        return res;
    }

    checkForward(): boolean {
        let res: boolean = true;
        if (this._forward == null){
            res = false;
            VacuumGripperSnapshotErrorCollector.reportForwardInvalid(<VacuumGripperSnapshot><unknown>this);
        }
        return res;
    }

    checkMachineName(): boolean {
        let res: boolean = true;
        if (this._machineName == null){
            res = false;
            VacuumGripperSnapshotErrorCollector.reportMachineNameInvalid(<VacuumGripperSnapshot><unknown>this);
        }
        return res;
    }

    checkState(): boolean {
        let res: boolean = true;
        if (this._state == null){
            res = false;
            VacuumGripperSnapshotErrorCollector.reportStateInvalid(<VacuumGripperSnapshot><unknown>this);
        }
        return res;
    }

    checkTimestamp(): boolean {
        let res: boolean = true;
        if (this._timestamp == null){
            res = false;
            VacuumGripperSnapshotErrorCollector.reportTimestampInvalid(<VacuumGripperSnapshot><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getForwardValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRotationValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getStateValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getMachineNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getHeightValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getTimestampValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "VacuumGripperSnapshot";
}
VacuumGripperSnapshot["__class"] = "ftdt.VacuumGripperSnapshot";
VacuumGripperSnapshot["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MachineDataObserver } from 'ftdt/MachineDataObserver';


import { VacuumGripperDataObserver } from 'ftdt/VacuumGripperDataObserver';


import { VacuumGripperSnapshotErrorCollector } from 'ftdt/VacuumGripperSnapshotErrorCollector';


import { VacuumGripperSnapshotObserver } from 'ftdt/VacuumGripperSnapshotObserver';


import { MachineState } from 'ftdt/MachineState';

