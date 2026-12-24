/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { MachineData } from 'ftdt/MachineData';
import { StringHelper } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { JavaUtilUtils } from '@umlp/commonj2ts';

export abstract class MultiProcessingData extends MachineData implements GemIdentifiable, GemBuildable {
    multiProcessingDataObservers: IUMLPList<MultiProcessingDataObserver>;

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
        this.multiProcessingDataObservers = <any>(new UMLPArrayList());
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

    public async addObserver$ftdt_MultiProcessingDataObserver(o: MultiProcessingDataObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MultiProcessingData with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await super.addObserver(o);
        await this.multiProcessingDataObservers.add(o);
    }

    public async addObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MultiProcessingDataObserver") >= 0)) || o === null)) {
            return <any>await this.addObserver$ftdt_MultiProcessingDataObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else throw new Error('invalid overload');
    }

    public async removeObserver$ftdt_MultiProcessingDataObserver(o: MultiProcessingDataObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MultiProcessingData with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.multiProcessingDataObservers.removeElement(o);
    }

    public async removeObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MultiProcessingDataObserver") >= 0)) || o === null)) {
            return <any>await this.removeObserver$ftdt_MultiProcessingDataObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else throw new Error('invalid overload');
    }

    public async containsObserver$ftdt_MultiProcessingDataObserver(o: MultiProcessingDataObserver): Promise<boolean> {
        return await this.multiProcessingDataObservers.contains(o);
    }

    public async containsObserver(o?: any): Promise<boolean> {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MultiProcessingDataObserver") >= 0)) || o === null)) {
            return <any>await this.containsObserver$ftdt_MultiProcessingDataObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else throw new Error('invalid overload');
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>MultiProcessingData){
            const multiProcessingData: MultiProcessingData = <MultiProcessingData>o;
            return (this.getGemId() === multiProcessingData.getGemId()) && /* equals */JavaUtilUtils.equalsSync(this._gripperPosition, multiProcessingData._gripperPosition) && /* equals */JavaUtilUtils.equalsSync(this._machineName, multiProcessingData._machineName) && /* equals */JavaUtilUtils.equalsSync(this._state, multiProcessingData._state) && /* equals */((a, b) => { return a.getTime() === b.getTime(); }) (this._timestamp, multiProcessingData._timestamp) && this._turntablePosVacuum === multiProcessingData.isTurntablePosVacuum() && this._turntablePosBelt === multiProcessingData.isTurntablePosBelt() && this._turntablePosSaw === multiProcessingData.isTurntablePosSaw() && this._sensOven === multiProcessingData.isSensOven() && this._ovenLight === multiProcessingData.isOvenLight() && this._compressorOn === multiProcessingData.isCompressorOn() && true;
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
        this.multiProcessingDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetGripperPosition(<MultiProcessingData><unknown>this, oldValue, _gripperPosition, scope)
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
        this.multiProcessingDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTurntablePosVacuum(<MultiProcessingData><unknown>this, oldValue, _turntablePosVacuum, scope)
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
        this.multiProcessingDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTurntablePosBelt(<MultiProcessingData><unknown>this, oldValue, _turntablePosBelt, scope)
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
        this.multiProcessingDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTurntablePosSaw(<MultiProcessingData><unknown>this, oldValue, _turntablePosSaw, scope)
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
        this.multiProcessingDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSensOven(<MultiProcessingData><unknown>this, oldValue, _sensOven, scope)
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
        this.multiProcessingDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetOvenLight(<MultiProcessingData><unknown>this, oldValue, _ovenLight, scope)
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
        this.multiProcessingDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCompressorOn(<MultiProcessingData><unknown>this, oldValue, _compressorOn, scope)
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
        this.multiProcessingDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachineName(<MultiProcessingData><unknown>this, oldValue, _machineName, scope)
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
        this.multiProcessingDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetState(<MultiProcessingData><unknown>this, oldValue, _state, scope)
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
        this.multiProcessingDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTimestamp(<MultiProcessingData><unknown>this, oldValue, _timestamp, scope)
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
            MultiProcessingDataErrorCollector.reportGripperPositionInvalid(<MultiProcessingData><unknown>this);
        }
        return res;
    }

    checkTurntablePosVacuum(): boolean {
        let res: boolean = true;
        if (this._turntablePosVacuum == null){
            res = false;
            MultiProcessingDataErrorCollector.reportTurntablePosVacuumInvalid(<MultiProcessingData><unknown>this);
        }
        return res;
    }

    checkTurntablePosBelt(): boolean {
        let res: boolean = true;
        if (this._turntablePosBelt == null){
            res = false;
            MultiProcessingDataErrorCollector.reportTurntablePosBeltInvalid(<MultiProcessingData><unknown>this);
        }
        return res;
    }

    checkTurntablePosSaw(): boolean {
        let res: boolean = true;
        if (this._turntablePosSaw == null){
            res = false;
            MultiProcessingDataErrorCollector.reportTurntablePosSawInvalid(<MultiProcessingData><unknown>this);
        }
        return res;
    }

    checkSensOven(): boolean {
        let res: boolean = true;
        if (this._sensOven == null){
            res = false;
            MultiProcessingDataErrorCollector.reportSensOvenInvalid(<MultiProcessingData><unknown>this);
        }
        return res;
    }

    checkOvenLight(): boolean {
        let res: boolean = true;
        if (this._ovenLight == null){
            res = false;
            MultiProcessingDataErrorCollector.reportOvenLightInvalid(<MultiProcessingData><unknown>this);
        }
        return res;
    }

    checkCompressorOn(): boolean {
        let res: boolean = true;
        if (this._compressorOn == null){
            res = false;
            MultiProcessingDataErrorCollector.reportCompressorOnInvalid(<MultiProcessingData><unknown>this);
        }
        return res;
    }

    checkMachineName(): boolean {
        let res: boolean = true;
        if (this._machineName == null){
            res = false;
            MultiProcessingDataErrorCollector.reportMachineNameInvalid(<MultiProcessingData><unknown>this);
        }
        return res;
    }

    checkState(): boolean {
        let res: boolean = true;
        if (this._state == null){
            res = false;
            MultiProcessingDataErrorCollector.reportStateInvalid(<MultiProcessingData><unknown>this);
        }
        return res;
    }

    checkTimestamp(): boolean {
        let res: boolean = true;
        if (this._timestamp == null){
            res = false;
            MultiProcessingDataErrorCollector.reportTimestampInvalid(<MultiProcessingData><unknown>this);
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

    public  __className: string = "MultiProcessingData";
}
MultiProcessingData["__class"] = "ftdt.MultiProcessingData";
MultiProcessingData["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MachineDataObserver } from 'ftdt/MachineDataObserver';


import { MultiProcessingDataErrorCollector } from 'ftdt/MultiProcessingDataErrorCollector';


import { MultiProcessingDataObserver } from 'ftdt/MultiProcessingDataObserver';


import { MachineState } from 'ftdt/MachineState';


import { GripperPosition } from 'ftdt/GripperPosition';

