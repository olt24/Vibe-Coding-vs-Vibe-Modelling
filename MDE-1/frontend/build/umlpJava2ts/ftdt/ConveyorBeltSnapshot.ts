/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';
import { StringHelper } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { JavaUtilUtils } from '@umlp/commonj2ts';

export class ConveyorBeltSnapshot extends ConveyorBeltData implements GemIdentifiable, GemBuildable {
    conveyorBeltSnapshotObservers: IUMLPList<ConveyorBeltSnapshotObserver>;

    _forward: boolean;

    _conveyorRunning: boolean;

    _machineName: string;

    _state: MachineState;

    _timestamp: Date;

    constructor() {
        super();
        this.conveyorBeltSnapshotObservers = <any>(new UMLPArrayList());
        this._forward = false;
        this._conveyorRunning = false;
        if (this._machineName === undefined) { this._machineName = null; }
        this._state = MachineState.IDLE;
        if (this._timestamp === undefined) { this._timestamp = null; }
    }

    public async addObserver$ftdt_ConveyorBeltSnapshotObserver(o: ConveyorBeltSnapshotObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on ConveyorBeltSnapshot with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await super.addObserver$ftdt_ConveyorBeltDataObserver(o);
        await this.conveyorBeltSnapshotObservers.add(o);
    }

    public async addObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.ConveyorBeltSnapshotObserver") >= 0)) || o === null)) {
            return <any>await this.addObserver$ftdt_ConveyorBeltSnapshotObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.ConveyorBeltDataObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else throw new Error('invalid overload');
    }

    public async removeObserver$ftdt_ConveyorBeltSnapshotObserver(o: ConveyorBeltSnapshotObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on ConveyorBeltSnapshot with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.conveyorBeltSnapshotObservers.removeElement(o);
    }

    public async removeObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.ConveyorBeltSnapshotObserver") >= 0)) || o === null)) {
            return <any>await this.removeObserver$ftdt_ConveyorBeltSnapshotObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.ConveyorBeltDataObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else throw new Error('invalid overload');
    }

    public async containsObserver$ftdt_ConveyorBeltSnapshotObserver(o: ConveyorBeltSnapshotObserver): Promise<boolean> {
        return await this.conveyorBeltSnapshotObservers.contains(o);
    }

    public async containsObserver(o?: any): Promise<boolean> {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.ConveyorBeltSnapshotObserver") >= 0)) || o === null)) {
            return <any>await this.containsObserver$ftdt_ConveyorBeltSnapshotObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.ConveyorBeltDataObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else throw new Error('invalid overload');
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>ConveyorBeltSnapshot){
            const conveyorBeltSnapshot: ConveyorBeltSnapshot = <ConveyorBeltSnapshot>o;
            return (this.getGemId() === conveyorBeltSnapshot.getGemId()) && /* equals */JavaUtilUtils.equalsSync(this._machineName, conveyorBeltSnapshot._machineName) && /* equals */JavaUtilUtils.equalsSync(this._state, conveyorBeltSnapshot._state) && /* equals */((a, b) => { return a.getTime() === b.getTime(); }) (this._timestamp, conveyorBeltSnapshot._timestamp) && this._forward === conveyorBeltSnapshot.isForward() && this._conveyorRunning === conveyorBeltSnapshot.isConveyorRunning() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public isForward(): boolean {
        return this._forward;
    }

    public async setForward$java_lang_Boolean(_forward: boolean) {
        await this.setForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_forward, NotificationScope.ALL);
    }

    public async setForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_forward: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._forward;
        this._forward = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_forward));
        this.setForwardPresent(true);
        this.checkForward();
        this.conveyorBeltSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetForward(<ConveyorBeltSnapshot><unknown>this, oldValue, _forward, scope)
        })(oldValue));
    }

    public async setForward(_forward?: any, scope?: any) {
        if (((typeof _forward === 'boolean') || _forward === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_forward, scope);
        } else if (((typeof _forward === 'boolean') || _forward === null) && scope === undefined) {
            return <any>await this.setForward$java_lang_Boolean(_forward);
        } else throw new Error('invalid overload');
    }

    public setForwardPresent(val: boolean) {
    }

    public isConveyorRunning(): boolean {
        return this._conveyorRunning;
    }

    public async setConveyorRunning$java_lang_Boolean(_conveyorRunning: boolean) {
        await this.setConveyorRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_conveyorRunning, NotificationScope.ALL);
    }

    public async setConveyorRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_conveyorRunning: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._conveyorRunning;
        this._conveyorRunning = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_conveyorRunning));
        this.setConveyorRunningPresent(true);
        this.checkConveyorRunning();
        this.conveyorBeltSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetConveyorRunning(<ConveyorBeltSnapshot><unknown>this, oldValue, _conveyorRunning, scope)
        })(oldValue));
    }

    public async setConveyorRunning(_conveyorRunning?: any, scope?: any) {
        if (((typeof _conveyorRunning === 'boolean') || _conveyorRunning === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setConveyorRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_conveyorRunning, scope);
        } else if (((typeof _conveyorRunning === 'boolean') || _conveyorRunning === null) && scope === undefined) {
            return <any>await this.setConveyorRunning$java_lang_Boolean(_conveyorRunning);
        } else throw new Error('invalid overload');
    }

    public setConveyorRunningPresent(val: boolean) {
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
        this.conveyorBeltSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachineName(<ConveyorBeltSnapshot><unknown>this, oldValue, _machineName, scope)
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
        this.conveyorBeltSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetState(<ConveyorBeltSnapshot><unknown>this, oldValue, _state, scope)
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
        this.conveyorBeltSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTimestamp(<ConveyorBeltSnapshot><unknown>this, oldValue, _timestamp, scope)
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

    checkForward(): boolean {
        let res: boolean = true;
        if (this._forward == null){
            res = false;
            ConveyorBeltSnapshotErrorCollector.reportForwardInvalid(<ConveyorBeltSnapshot><unknown>this);
        }
        return res;
    }

    checkConveyorRunning(): boolean {
        let res: boolean = true;
        if (this._conveyorRunning == null){
            res = false;
            ConveyorBeltSnapshotErrorCollector.reportConveyorRunningInvalid(<ConveyorBeltSnapshot><unknown>this);
        }
        return res;
    }

    checkMachineName(): boolean {
        let res: boolean = true;
        if (this._machineName == null){
            res = false;
            ConveyorBeltSnapshotErrorCollector.reportMachineNameInvalid(<ConveyorBeltSnapshot><unknown>this);
        }
        return res;
    }

    checkState(): boolean {
        let res: boolean = true;
        if (this._state == null){
            res = false;
            ConveyorBeltSnapshotErrorCollector.reportStateInvalid(<ConveyorBeltSnapshot><unknown>this);
        }
        return res;
    }

    checkTimestamp(): boolean {
        let res: boolean = true;
        if (this._timestamp == null){
            res = false;
            ConveyorBeltSnapshotErrorCollector.reportTimestampInvalid(<ConveyorBeltSnapshot><unknown>this);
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

    public getConveyorRunningValidationError(): (ValidationError | null) {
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

    public getTimestampValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "ConveyorBeltSnapshot";
}
ConveyorBeltSnapshot["__class"] = "ftdt.ConveyorBeltSnapshot";
ConveyorBeltSnapshot["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MachineDataObserver } from 'ftdt/MachineDataObserver';


import { ConveyorBeltDataObserver } from 'ftdt/ConveyorBeltDataObserver';


import { ConveyorBeltSnapshotErrorCollector } from 'ftdt/ConveyorBeltSnapshotErrorCollector';


import { ConveyorBeltSnapshotObserver } from 'ftdt/ConveyorBeltSnapshotObserver';


import { MachineState } from 'ftdt/MachineState';

