/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { MultiProcessingData } from 'ftdt/MultiProcessingData';
import { StringHelper } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { JavaUtilUtils } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot extends MultiProcessingData implements GemIdentifiable, GemBuildable {
    multiProcessingSnapshotObservers: IUMLPList<MultiProcessingSnapshotObserver>;

    _gripperPosition: GripperPosition;

    _turntablePosVacuum: boolean;

    _turntablePosBelt: boolean;

    _turntablePosSaw: boolean;

    _sensOven: boolean;

    _ovenLight: boolean;

    _compressorOn: boolean;

    _machineName: string;

    _state: MachineState;

    _timestamp: Date;

    constructor() {
        super();
        this.multiProcessingSnapshotObservers = <any>(new UMLPArrayList());
        this._gripperPosition = GripperPosition.NONE;
        this._turntablePosVacuum = false;
        this._turntablePosBelt = false;
        this._turntablePosSaw = false;
        this._sensOven = false;
        this._ovenLight = false;
        this._compressorOn = false;
        if (this._machineName === undefined) { this._machineName = null; }
        this._state = MachineState.IDLE;
        if (this._timestamp === undefined) { this._timestamp = null; }
    }

    public async addObserver$ftdt_MultiProcessingSnapshotObserver(o: MultiProcessingSnapshotObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MultiProcessingSnapshot with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await super.addObserver$ftdt_MultiProcessingDataObserver(o);
        await this.multiProcessingSnapshotObservers.add(o);
    }

    public async addObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MultiProcessingSnapshotObserver") >= 0)) || o === null)) {
            return <any>await this.addObserver$ftdt_MultiProcessingSnapshotObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MultiProcessingDataObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else throw new Error('invalid overload');
    }

    public async removeObserver$ftdt_MultiProcessingSnapshotObserver(o: MultiProcessingSnapshotObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MultiProcessingSnapshot with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.multiProcessingSnapshotObservers.removeElement(o);
    }

    public async removeObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MultiProcessingSnapshotObserver") >= 0)) || o === null)) {
            return <any>await this.removeObserver$ftdt_MultiProcessingSnapshotObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MultiProcessingDataObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else throw new Error('invalid overload');
    }

    public async containsObserver$ftdt_MultiProcessingSnapshotObserver(o: MultiProcessingSnapshotObserver): Promise<boolean> {
        return await this.multiProcessingSnapshotObservers.contains(o);
    }

    public async containsObserver(o?: any): Promise<boolean> {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MultiProcessingSnapshotObserver") >= 0)) || o === null)) {
            return <any>await this.containsObserver$ftdt_MultiProcessingSnapshotObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MultiProcessingDataObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else throw new Error('invalid overload');
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>MultiProcessingSnapshot){
            const multiProcessingSnapshot: MultiProcessingSnapshot = <MultiProcessingSnapshot>o;
            return (this.getGemId() === multiProcessingSnapshot.getGemId()) && /* equals */JavaUtilUtils.equalsSync(this._gripperPosition, multiProcessingSnapshot._gripperPosition) && /* equals */JavaUtilUtils.equalsSync(this._machineName, multiProcessingSnapshot._machineName) && /* equals */JavaUtilUtils.equalsSync(this._state, multiProcessingSnapshot._state) && /* equals */((a, b) => { return a.getTime() === b.getTime(); }) (this._timestamp, multiProcessingSnapshot._timestamp) && this._turntablePosVacuum === multiProcessingSnapshot.isTurntablePosVacuum() && this._turntablePosBelt === multiProcessingSnapshot.isTurntablePosBelt() && this._turntablePosSaw === multiProcessingSnapshot.isTurntablePosSaw() && this._sensOven === multiProcessingSnapshot.isSensOven() && this._ovenLight === multiProcessingSnapshot.isOvenLight() && this._compressorOn === multiProcessingSnapshot.isCompressorOn() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getGripperPosition(): GripperPosition {
        return this._gripperPosition;
    }

    public async setGripperPosition$ftdt_GripperPosition(_gripperPosition: GripperPosition) {
        await this.setGripperPosition$ftdt_GripperPosition$umlp_backendrte_common_NotificationScope(_gripperPosition, NotificationScope.ALL);
    }

    public async setGripperPosition$ftdt_GripperPosition$umlp_backendrte_common_NotificationScope(_gripperPosition: GripperPosition, scope: NotificationScope) {
        const oldValue: GripperPosition = this._gripperPosition;
        this._gripperPosition = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_gripperPosition));
        this.setGripperPositionPresent(true);
        this.checkGripperPosition();
        this.multiProcessingSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetGripperPosition(<MultiProcessingSnapshot><unknown>this, oldValue, _gripperPosition, scope)
        })(oldValue));
    }

    public async setGripperPosition(_gripperPosition?: any, scope?: any) {
        if (((typeof _gripperPosition === 'number') || _gripperPosition === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setGripperPosition$ftdt_GripperPosition$umlp_backendrte_common_NotificationScope(_gripperPosition, scope);
        } else if (((typeof _gripperPosition === 'number') || _gripperPosition === null) && scope === undefined) {
            return <any>await this.setGripperPosition$ftdt_GripperPosition(_gripperPosition);
        } else throw new Error('invalid overload');
    }

    public setGripperPositionPresent(val: boolean) {
    }

    public isTurntablePosVacuum(): boolean {
        return this._turntablePosVacuum;
    }

    public async setTurntablePosVacuum$java_lang_Boolean(_turntablePosVacuum: boolean) {
        await this.setTurntablePosVacuum$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_turntablePosVacuum, NotificationScope.ALL);
    }

    public async setTurntablePosVacuum$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_turntablePosVacuum: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._turntablePosVacuum;
        this._turntablePosVacuum = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_turntablePosVacuum));
        this.setTurntablePosVacuumPresent(true);
        this.checkTurntablePosVacuum();
        this.multiProcessingSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTurntablePosVacuum(<MultiProcessingSnapshot><unknown>this, oldValue, _turntablePosVacuum, scope)
        })(oldValue));
    }

    public async setTurntablePosVacuum(_turntablePosVacuum?: any, scope?: any) {
        if (((typeof _turntablePosVacuum === 'boolean') || _turntablePosVacuum === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTurntablePosVacuum$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_turntablePosVacuum, scope);
        } else if (((typeof _turntablePosVacuum === 'boolean') || _turntablePosVacuum === null) && scope === undefined) {
            return <any>await this.setTurntablePosVacuum$java_lang_Boolean(_turntablePosVacuum);
        } else throw new Error('invalid overload');
    }

    public setTurntablePosVacuumPresent(val: boolean) {
    }

    public isTurntablePosBelt(): boolean {
        return this._turntablePosBelt;
    }

    public async setTurntablePosBelt$java_lang_Boolean(_turntablePosBelt: boolean) {
        await this.setTurntablePosBelt$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_turntablePosBelt, NotificationScope.ALL);
    }

    public async setTurntablePosBelt$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_turntablePosBelt: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._turntablePosBelt;
        this._turntablePosBelt = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_turntablePosBelt));
        this.setTurntablePosBeltPresent(true);
        this.checkTurntablePosBelt();
        this.multiProcessingSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTurntablePosBelt(<MultiProcessingSnapshot><unknown>this, oldValue, _turntablePosBelt, scope)
        })(oldValue));
    }

    public async setTurntablePosBelt(_turntablePosBelt?: any, scope?: any) {
        if (((typeof _turntablePosBelt === 'boolean') || _turntablePosBelt === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTurntablePosBelt$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_turntablePosBelt, scope);
        } else if (((typeof _turntablePosBelt === 'boolean') || _turntablePosBelt === null) && scope === undefined) {
            return <any>await this.setTurntablePosBelt$java_lang_Boolean(_turntablePosBelt);
        } else throw new Error('invalid overload');
    }

    public setTurntablePosBeltPresent(val: boolean) {
    }

    public isTurntablePosSaw(): boolean {
        return this._turntablePosSaw;
    }

    public async setTurntablePosSaw$java_lang_Boolean(_turntablePosSaw: boolean) {
        await this.setTurntablePosSaw$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_turntablePosSaw, NotificationScope.ALL);
    }

    public async setTurntablePosSaw$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_turntablePosSaw: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._turntablePosSaw;
        this._turntablePosSaw = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_turntablePosSaw));
        this.setTurntablePosSawPresent(true);
        this.checkTurntablePosSaw();
        this.multiProcessingSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTurntablePosSaw(<MultiProcessingSnapshot><unknown>this, oldValue, _turntablePosSaw, scope)
        })(oldValue));
    }

    public async setTurntablePosSaw(_turntablePosSaw?: any, scope?: any) {
        if (((typeof _turntablePosSaw === 'boolean') || _turntablePosSaw === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTurntablePosSaw$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_turntablePosSaw, scope);
        } else if (((typeof _turntablePosSaw === 'boolean') || _turntablePosSaw === null) && scope === undefined) {
            return <any>await this.setTurntablePosSaw$java_lang_Boolean(_turntablePosSaw);
        } else throw new Error('invalid overload');
    }

    public setTurntablePosSawPresent(val: boolean) {
    }

    public isSensOven(): boolean {
        return this._sensOven;
    }

    public async setSensOven$java_lang_Boolean(_sensOven: boolean) {
        await this.setSensOven$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_sensOven, NotificationScope.ALL);
    }

    public async setSensOven$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_sensOven: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._sensOven;
        this._sensOven = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_sensOven));
        this.setSensOvenPresent(true);
        this.checkSensOven();
        this.multiProcessingSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSensOven(<MultiProcessingSnapshot><unknown>this, oldValue, _sensOven, scope)
        })(oldValue));
    }

    public async setSensOven(_sensOven?: any, scope?: any) {
        if (((typeof _sensOven === 'boolean') || _sensOven === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setSensOven$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_sensOven, scope);
        } else if (((typeof _sensOven === 'boolean') || _sensOven === null) && scope === undefined) {
            return <any>await this.setSensOven$java_lang_Boolean(_sensOven);
        } else throw new Error('invalid overload');
    }

    public setSensOvenPresent(val: boolean) {
    }

    public isOvenLight(): boolean {
        return this._ovenLight;
    }

    public async setOvenLight$java_lang_Boolean(_ovenLight: boolean) {
        await this.setOvenLight$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_ovenLight, NotificationScope.ALL);
    }

    public async setOvenLight$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_ovenLight: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._ovenLight;
        this._ovenLight = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_ovenLight));
        this.setOvenLightPresent(true);
        this.checkOvenLight();
        this.multiProcessingSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetOvenLight(<MultiProcessingSnapshot><unknown>this, oldValue, _ovenLight, scope)
        })(oldValue));
    }

    public async setOvenLight(_ovenLight?: any, scope?: any) {
        if (((typeof _ovenLight === 'boolean') || _ovenLight === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setOvenLight$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_ovenLight, scope);
        } else if (((typeof _ovenLight === 'boolean') || _ovenLight === null) && scope === undefined) {
            return <any>await this.setOvenLight$java_lang_Boolean(_ovenLight);
        } else throw new Error('invalid overload');
    }

    public setOvenLightPresent(val: boolean) {
    }

    public isCompressorOn(): boolean {
        return this._compressorOn;
    }

    public async setCompressorOn$java_lang_Boolean(_compressorOn: boolean) {
        await this.setCompressorOn$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_compressorOn, NotificationScope.ALL);
    }

    public async setCompressorOn$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_compressorOn: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._compressorOn;
        this._compressorOn = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_compressorOn));
        this.setCompressorOnPresent(true);
        this.checkCompressorOn();
        this.multiProcessingSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCompressorOn(<MultiProcessingSnapshot><unknown>this, oldValue, _compressorOn, scope)
        })(oldValue));
    }

    public async setCompressorOn(_compressorOn?: any, scope?: any) {
        if (((typeof _compressorOn === 'boolean') || _compressorOn === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCompressorOn$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_compressorOn, scope);
        } else if (((typeof _compressorOn === 'boolean') || _compressorOn === null) && scope === undefined) {
            return <any>await this.setCompressorOn$java_lang_Boolean(_compressorOn);
        } else throw new Error('invalid overload');
    }

    public setCompressorOnPresent(val: boolean) {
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
        this.multiProcessingSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachineName(<MultiProcessingSnapshot><unknown>this, oldValue, _machineName, scope)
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
        this.multiProcessingSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetState(<MultiProcessingSnapshot><unknown>this, oldValue, _state, scope)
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
        this.multiProcessingSnapshotObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTimestamp(<MultiProcessingSnapshot><unknown>this, oldValue, _timestamp, scope)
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

    checkGripperPosition(): boolean {
        let res: boolean = true;
        if (this._gripperPosition == null){
            res = false;
            MultiProcessingSnapshotErrorCollector.reportGripperPositionInvalid(<MultiProcessingSnapshot><unknown>this);
        }
        return res;
    }

    checkTurntablePosVacuum(): boolean {
        let res: boolean = true;
        if (this._turntablePosVacuum == null){
            res = false;
            MultiProcessingSnapshotErrorCollector.reportTurntablePosVacuumInvalid(<MultiProcessingSnapshot><unknown>this);
        }
        return res;
    }

    checkTurntablePosBelt(): boolean {
        let res: boolean = true;
        if (this._turntablePosBelt == null){
            res = false;
            MultiProcessingSnapshotErrorCollector.reportTurntablePosBeltInvalid(<MultiProcessingSnapshot><unknown>this);
        }
        return res;
    }

    checkTurntablePosSaw(): boolean {
        let res: boolean = true;
        if (this._turntablePosSaw == null){
            res = false;
            MultiProcessingSnapshotErrorCollector.reportTurntablePosSawInvalid(<MultiProcessingSnapshot><unknown>this);
        }
        return res;
    }

    checkSensOven(): boolean {
        let res: boolean = true;
        if (this._sensOven == null){
            res = false;
            MultiProcessingSnapshotErrorCollector.reportSensOvenInvalid(<MultiProcessingSnapshot><unknown>this);
        }
        return res;
    }

    checkOvenLight(): boolean {
        let res: boolean = true;
        if (this._ovenLight == null){
            res = false;
            MultiProcessingSnapshotErrorCollector.reportOvenLightInvalid(<MultiProcessingSnapshot><unknown>this);
        }
        return res;
    }

    checkCompressorOn(): boolean {
        let res: boolean = true;
        if (this._compressorOn == null){
            res = false;
            MultiProcessingSnapshotErrorCollector.reportCompressorOnInvalid(<MultiProcessingSnapshot><unknown>this);
        }
        return res;
    }

    checkMachineName(): boolean {
        let res: boolean = true;
        if (this._machineName == null){
            res = false;
            MultiProcessingSnapshotErrorCollector.reportMachineNameInvalid(<MultiProcessingSnapshot><unknown>this);
        }
        return res;
    }

    checkState(): boolean {
        let res: boolean = true;
        if (this._state == null){
            res = false;
            MultiProcessingSnapshotErrorCollector.reportStateInvalid(<MultiProcessingSnapshot><unknown>this);
        }
        return res;
    }

    checkTimestamp(): boolean {
        let res: boolean = true;
        if (this._timestamp == null){
            res = false;
            MultiProcessingSnapshotErrorCollector.reportTimestampInvalid(<MultiProcessingSnapshot><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getTurntablePosVacuumValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getTurntablePosBeltValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getOvenLightValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCompressorOnValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getGripperPositionValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getStateValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getSensOvenValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getTurntablePosSawValidationError(): (ValidationError | null) {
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

    public  __className: string = "MultiProcessingSnapshot";
}
MultiProcessingSnapshot["__class"] = "ftdt.MultiProcessingSnapshot";
MultiProcessingSnapshot["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MachineDataObserver } from 'ftdt/MachineDataObserver';


import { MultiProcessingDataObserver } from 'ftdt/MultiProcessingDataObserver';


import { MultiProcessingSnapshotErrorCollector } from 'ftdt/MultiProcessingSnapshotErrorCollector';


import { MultiProcessingSnapshotObserver } from 'ftdt/MultiProcessingSnapshotObserver';


import { MachineState } from 'ftdt/MachineState';


import { GripperPosition } from 'ftdt/GripperPosition';

