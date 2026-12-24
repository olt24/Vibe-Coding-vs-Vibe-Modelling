/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { HighBayData } from 'ftdt/HighBayData';
import { StringHelper } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { JavaUtilUtils } from '@umlp/commonj2ts';

export class HighBaySnapshot extends HighBayData implements GemIdentifiable, GemBuildable {
    highBaySnapshotObservers: IUMLPList<HighBaySnapshotObserver>;

    _cantileverForward: boolean;

    _cantileverBackward: boolean;

    _cantileverUp: boolean;

    _cantileverDown: boolean;

    _conveyorForward: boolean;

    _conveyorBackward: boolean;

    _horizontal: number;

    _height: number;

    _machineName: string;

    _state: MachineState;

    _timestamp: Date;

    constructor() {
        super();
        this.highBaySnapshotObservers = <any>(new UMLPArrayList());
        this._cantileverForward = false;
        this._cantileverBackward = false;
        this._cantileverUp = false;
        this._cantileverDown = false;
        this._conveyorForward = false;
        this._conveyorBackward = false;
        this._horizontal = 0;
        this._height = 0;
        if (this._machineName === undefined) { this._machineName = null; }
        this._state = MachineState.IDLE;
        if (this._timestamp === undefined) { this._timestamp = null; }
    }

    public async addObserver$ftdt_HighBaySnapshotObserver(o: HighBaySnapshotObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on HighBaySnapshot with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await super.addObserver$ftdt_HighBayDataObserver(o);
        await this.highBaySnapshotObservers.add(o);
    }

    public async addObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.HighBaySnapshotObserver") >= 0)) || o === null)) {
            return <any>await this.addObserver$ftdt_HighBaySnapshotObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.HighBayDataObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else throw new Error('invalid overload');
    }

    public async removeObserver$ftdt_HighBaySnapshotObserver(o: HighBaySnapshotObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on HighBaySnapshot with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.highBaySnapshotObservers.removeElement(o);
    }

    public async removeObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.HighBaySnapshotObserver") >= 0)) || o === null)) {
            return <any>await this.removeObserver$ftdt_HighBaySnapshotObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.HighBayDataObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else throw new Error('invalid overload');
    }

    public async containsObserver$ftdt_HighBaySnapshotObserver(o: HighBaySnapshotObserver): Promise<boolean> {
        return await this.highBaySnapshotObservers.contains(o);
    }

    public async containsObserver(o?: any): Promise<boolean> {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.HighBaySnapshotObserver") >= 0)) || o === null)) {
            return <any>await this.containsObserver$ftdt_HighBaySnapshotObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.HighBayDataObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else throw new Error('invalid overload');
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>HighBaySnapshot){
            const highBaySnapshot: HighBaySnapshot = <HighBaySnapshot>o;
            return (this.getGemId() === highBaySnapshot.getGemId()) && (this._horizontal === highBaySnapshot.getHorizontal()) && (this._height === highBaySnapshot.getHeight()) && /* equals */JavaUtilUtils.equalsSync(this._machineName, highBaySnapshot._machineName) && /* equals */JavaUtilUtils.equalsSync(this._state, highBaySnapshot._state) && /* equals */((a, b) => { return a.getTime() === b.getTime(); }) (this._timestamp, highBaySnapshot._timestamp) && this._cantileverForward === highBaySnapshot.isCantileverForward() && this._cantileverBackward === highBaySnapshot.isCantileverBackward() && this._cantileverUp === highBaySnapshot.isCantileverUp() && this._cantileverDown === highBaySnapshot.isCantileverDown() && this._conveyorForward === highBaySnapshot.isConveyorForward() && this._conveyorBackward === highBaySnapshot.isConveyorBackward() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public isCantileverForward(): boolean {
        return this._cantileverForward;
    }

    public async setCantileverForward$java_lang_Boolean(_cantileverForward: boolean) {
        await this.setCantileverForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_cantileverForward, NotificationScope.ALL);
    }

    public async setCantileverForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_cantileverForward: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._cantileverForward;
        this._cantileverForward = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_cantileverForward));
        this.setCantileverForwardPresent(true);
        this.checkCantileverForward();
        this.highBaySnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCantileverForward(<HighBaySnapshot><unknown>this, oldValue, _cantileverForward, scope)
        })(oldValue));
    }

    public async setCantileverForward(_cantileverForward?: any, scope?: any) {
        if (((typeof _cantileverForward === 'boolean') || _cantileverForward === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCantileverForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_cantileverForward, scope);
        } else if (((typeof _cantileverForward === 'boolean') || _cantileverForward === null) && scope === undefined) {
            return <any>await this.setCantileverForward$java_lang_Boolean(_cantileverForward);
        } else throw new Error('invalid overload');
    }

    public setCantileverForwardPresent(val: boolean) {
    }

    public isCantileverBackward(): boolean {
        return this._cantileverBackward;
    }

    public async setCantileverBackward$java_lang_Boolean(_cantileverBackward: boolean) {
        await this.setCantileverBackward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_cantileverBackward, NotificationScope.ALL);
    }

    public async setCantileverBackward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_cantileverBackward: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._cantileverBackward;
        this._cantileverBackward = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_cantileverBackward));
        this.setCantileverBackwardPresent(true);
        this.checkCantileverBackward();
        this.highBaySnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCantileverBackward(<HighBaySnapshot><unknown>this, oldValue, _cantileverBackward, scope)
        })(oldValue));
    }

    public async setCantileverBackward(_cantileverBackward?: any, scope?: any) {
        if (((typeof _cantileverBackward === 'boolean') || _cantileverBackward === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCantileverBackward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_cantileverBackward, scope);
        } else if (((typeof _cantileverBackward === 'boolean') || _cantileverBackward === null) && scope === undefined) {
            return <any>await this.setCantileverBackward$java_lang_Boolean(_cantileverBackward);
        } else throw new Error('invalid overload');
    }

    public setCantileverBackwardPresent(val: boolean) {
    }

    public isCantileverUp(): boolean {
        return this._cantileverUp;
    }

    public async setCantileverUp$java_lang_Boolean(_cantileverUp: boolean) {
        await this.setCantileverUp$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_cantileverUp, NotificationScope.ALL);
    }

    public async setCantileverUp$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_cantileverUp: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._cantileverUp;
        this._cantileverUp = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_cantileverUp));
        this.setCantileverUpPresent(true);
        this.checkCantileverUp();
        this.highBaySnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCantileverUp(<HighBaySnapshot><unknown>this, oldValue, _cantileverUp, scope)
        })(oldValue));
    }

    public async setCantileverUp(_cantileverUp?: any, scope?: any) {
        if (((typeof _cantileverUp === 'boolean') || _cantileverUp === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCantileverUp$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_cantileverUp, scope);
        } else if (((typeof _cantileverUp === 'boolean') || _cantileverUp === null) && scope === undefined) {
            return <any>await this.setCantileverUp$java_lang_Boolean(_cantileverUp);
        } else throw new Error('invalid overload');
    }

    public setCantileverUpPresent(val: boolean) {
    }

    public isCantileverDown(): boolean {
        return this._cantileverDown;
    }

    public async setCantileverDown$java_lang_Boolean(_cantileverDown: boolean) {
        await this.setCantileverDown$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_cantileverDown, NotificationScope.ALL);
    }

    public async setCantileverDown$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_cantileverDown: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._cantileverDown;
        this._cantileverDown = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_cantileverDown));
        this.setCantileverDownPresent(true);
        this.checkCantileverDown();
        this.highBaySnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCantileverDown(<HighBaySnapshot><unknown>this, oldValue, _cantileverDown, scope)
        })(oldValue));
    }

    public async setCantileverDown(_cantileverDown?: any, scope?: any) {
        if (((typeof _cantileverDown === 'boolean') || _cantileverDown === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCantileverDown$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_cantileverDown, scope);
        } else if (((typeof _cantileverDown === 'boolean') || _cantileverDown === null) && scope === undefined) {
            return <any>await this.setCantileverDown$java_lang_Boolean(_cantileverDown);
        } else throw new Error('invalid overload');
    }

    public setCantileverDownPresent(val: boolean) {
    }

    public isConveyorForward(): boolean {
        return this._conveyorForward;
    }

    public async setConveyorForward$java_lang_Boolean(_conveyorForward: boolean) {
        await this.setConveyorForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_conveyorForward, NotificationScope.ALL);
    }

    public async setConveyorForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_conveyorForward: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._conveyorForward;
        this._conveyorForward = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_conveyorForward));
        this.setConveyorForwardPresent(true);
        this.checkConveyorForward();
        this.highBaySnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetConveyorForward(<HighBaySnapshot><unknown>this, oldValue, _conveyorForward, scope)
        })(oldValue));
    }

    public async setConveyorForward(_conveyorForward?: any, scope?: any) {
        if (((typeof _conveyorForward === 'boolean') || _conveyorForward === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setConveyorForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_conveyorForward, scope);
        } else if (((typeof _conveyorForward === 'boolean') || _conveyorForward === null) && scope === undefined) {
            return <any>await this.setConveyorForward$java_lang_Boolean(_conveyorForward);
        } else throw new Error('invalid overload');
    }

    public setConveyorForwardPresent(val: boolean) {
    }

    public isConveyorBackward(): boolean {
        return this._conveyorBackward;
    }

    public async setConveyorBackward$java_lang_Boolean(_conveyorBackward: boolean) {
        await this.setConveyorBackward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_conveyorBackward, NotificationScope.ALL);
    }

    public async setConveyorBackward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_conveyorBackward: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._conveyorBackward;
        this._conveyorBackward = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_conveyorBackward));
        this.setConveyorBackwardPresent(true);
        this.checkConveyorBackward();
        this.highBaySnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetConveyorBackward(<HighBaySnapshot><unknown>this, oldValue, _conveyorBackward, scope)
        })(oldValue));
    }

    public async setConveyorBackward(_conveyorBackward?: any, scope?: any) {
        if (((typeof _conveyorBackward === 'boolean') || _conveyorBackward === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setConveyorBackward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_conveyorBackward, scope);
        } else if (((typeof _conveyorBackward === 'boolean') || _conveyorBackward === null) && scope === undefined) {
            return <any>await this.setConveyorBackward$java_lang_Boolean(_conveyorBackward);
        } else throw new Error('invalid overload');
    }

    public setConveyorBackwardPresent(val: boolean) {
    }

    public getHorizontal(): number {
        return this._horizontal;
    }

    public async setHorizontal$java_lang_Long(_horizontal: number) {
        await this.setHorizontal$java_lang_Long$umlp_backendrte_common_NotificationScope(_horizontal, NotificationScope.ALL);
    }

    public async setHorizontal$java_lang_Long$umlp_backendrte_common_NotificationScope(_horizontal: number, scope: NotificationScope) {
        const oldValue: number = this._horizontal;
        this._horizontal = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_horizontal));
        this.setHorizontalPresent(true);
        this.checkHorizontal();
        this.highBaySnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetHorizontal(<HighBaySnapshot><unknown>this, oldValue, _horizontal, scope)
        })(oldValue));
    }

    public async setHorizontal(_horizontal?: any, scope?: any) {
        if (((typeof _horizontal === 'number') || _horizontal === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setHorizontal$java_lang_Long$umlp_backendrte_common_NotificationScope(_horizontal, scope);
        } else if (((typeof _horizontal === 'number') || _horizontal === null) && scope === undefined) {
            return <any>await this.setHorizontal$java_lang_Long(_horizontal);
        } else throw new Error('invalid overload');
    }

    public setHorizontalPresent(val: boolean) {
    }

    public getHeight(): number {
        return this._height;
    }

    public async setHeight$java_lang_Long(_height: number) {
        await this.setHeight$java_lang_Long$umlp_backendrte_common_NotificationScope(_height, NotificationScope.ALL);
    }

    public async setHeight$java_lang_Long$umlp_backendrte_common_NotificationScope(_height: number, scope: NotificationScope) {
        const oldValue: number = this._height;
        this._height = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_height));
        this.setHeightPresent(true);
        this.checkHeight();
        this.highBaySnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetHeight(<HighBaySnapshot><unknown>this, oldValue, _height, scope)
        })(oldValue));
    }

    public async setHeight(_height?: any, scope?: any) {
        if (((typeof _height === 'number') || _height === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setHeight$java_lang_Long$umlp_backendrte_common_NotificationScope(_height, scope);
        } else if (((typeof _height === 'number') || _height === null) && scope === undefined) {
            return <any>await this.setHeight$java_lang_Long(_height);
        } else throw new Error('invalid overload');
    }

    public setHeightPresent(val: boolean) {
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
        this.highBaySnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachineName(<HighBaySnapshot><unknown>this, oldValue, _machineName, scope)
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
        this.highBaySnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetState(<HighBaySnapshot><unknown>this, oldValue, _state, scope)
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
        this.highBaySnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTimestamp(<HighBaySnapshot><unknown>this, oldValue, _timestamp, scope)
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

    checkCantileverForward(): boolean {
        let res: boolean = true;
        if (this._cantileverForward == null){
            res = false;
            HighBaySnapshotErrorCollector.reportCantileverForwardInvalid(<HighBaySnapshot><unknown>this);
        }
        return res;
    }

    checkCantileverBackward(): boolean {
        let res: boolean = true;
        if (this._cantileverBackward == null){
            res = false;
            HighBaySnapshotErrorCollector.reportCantileverBackwardInvalid(<HighBaySnapshot><unknown>this);
        }
        return res;
    }

    checkCantileverUp(): boolean {
        let res: boolean = true;
        if (this._cantileverUp == null){
            res = false;
            HighBaySnapshotErrorCollector.reportCantileverUpInvalid(<HighBaySnapshot><unknown>this);
        }
        return res;
    }

    checkCantileverDown(): boolean {
        let res: boolean = true;
        if (this._cantileverDown == null){
            res = false;
            HighBaySnapshotErrorCollector.reportCantileverDownInvalid(<HighBaySnapshot><unknown>this);
        }
        return res;
    }

    checkConveyorForward(): boolean {
        let res: boolean = true;
        if (this._conveyorForward == null){
            res = false;
            HighBaySnapshotErrorCollector.reportConveyorForwardInvalid(<HighBaySnapshot><unknown>this);
        }
        return res;
    }

    checkConveyorBackward(): boolean {
        let res: boolean = true;
        if (this._conveyorBackward == null){
            res = false;
            HighBaySnapshotErrorCollector.reportConveyorBackwardInvalid(<HighBaySnapshot><unknown>this);
        }
        return res;
    }

    checkHorizontal(): boolean {
        let res: boolean = true;
        if (this._horizontal == null){
            res = false;
            HighBaySnapshotErrorCollector.reportHorizontalInvalid(<HighBaySnapshot><unknown>this);
        }
        return res;
    }

    checkHeight(): boolean {
        let res: boolean = true;
        if (this._height == null){
            res = false;
            HighBaySnapshotErrorCollector.reportHeightInvalid(<HighBaySnapshot><unknown>this);
        }
        return res;
    }

    checkMachineName(): boolean {
        let res: boolean = true;
        if (this._machineName == null){
            res = false;
            HighBaySnapshotErrorCollector.reportMachineNameInvalid(<HighBaySnapshot><unknown>this);
        }
        return res;
    }

    checkState(): boolean {
        let res: boolean = true;
        if (this._state == null){
            res = false;
            HighBaySnapshotErrorCollector.reportStateInvalid(<HighBaySnapshot><unknown>this);
        }
        return res;
    }

    checkTimestamp(): boolean {
        let res: boolean = true;
        if (this._timestamp == null){
            res = false;
            HighBaySnapshotErrorCollector.reportTimestampInvalid(<HighBaySnapshot><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getCantileverBackwardValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getHorizontalValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCantileverForwardValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCantileverDownValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getConveyorForwardValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getStateValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getConveyorBackwardValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getMachineNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCantileverUpValidationError(): (ValidationError | null) {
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

    public  __className: string = "HighBaySnapshot";
}
HighBaySnapshot["__class"] = "ftdt.HighBaySnapshot";
HighBaySnapshot["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MachineDataObserver } from 'ftdt/MachineDataObserver';


import { HighBayDataObserver } from 'ftdt/HighBayDataObserver';


import { HighBaySnapshotErrorCollector } from 'ftdt/HighBaySnapshotErrorCollector';


import { HighBaySnapshotObserver } from 'ftdt/HighBaySnapshotObserver';


import { MachineState } from 'ftdt/MachineState';

