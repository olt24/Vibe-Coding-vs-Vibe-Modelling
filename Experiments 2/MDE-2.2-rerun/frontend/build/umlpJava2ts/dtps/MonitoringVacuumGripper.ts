/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { StringHelper } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { JavaUtilUtils } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper extends MonitoringMachine implements GemIdentifiable, GemBuildable {
    monitoringVacuumGripperObservers: IUMLPList<MonitoringVacuumGripperObserver>;

    _actVerticalUp: boolean;

    _actVerticalDown: boolean;

    _actRotRight: boolean;

    _actRotLeft: boolean;

    _actArmOut: boolean;

    _actArmIn: boolean;

    _compressorOn: boolean;

    _valve: boolean;

    _rotation: number;

    _height: number;

    _forward: number;

    _name: string;

    _displayName: string;

    _mqttTopic: string;

    _state: MachineState;

    _temperature: number;

    _rpm: number;

    _co2PerEvent: number;

    _electricityKwhPerEvent: number;

    _lastMaintenance: string;

    _maintenanceDue: string;

    _registrationIndex: number;

    _lineIndex: number;

    constructor() {
        super();
        this.monitoringVacuumGripperObservers = <any>(new UMLPArrayList());
        this._actVerticalUp = false;
        this._actVerticalDown = false;
        this._actRotRight = false;
        this._actRotLeft = false;
        this._actArmOut = false;
        this._actArmIn = false;
        this._compressorOn = false;
        this._valve = false;
        if (this._rotation === undefined) { this._rotation = null; }
        if (this._height === undefined) { this._height = null; }
        if (this._forward === undefined) { this._forward = null; }
        if (this._name === undefined) { this._name = null; }
        if (this._displayName === undefined) { this._displayName = null; }
        if (this._mqttTopic === undefined) { this._mqttTopic = null; }
        if (this._state === undefined) { this._state = null; }
        if (this._temperature === undefined) { this._temperature = null; }
        if (this._rpm === undefined) { this._rpm = null; }
        if (this._co2PerEvent === undefined) { this._co2PerEvent = null; }
        if (this._electricityKwhPerEvent === undefined) { this._electricityKwhPerEvent = null; }
        if (this._lastMaintenance === undefined) { this._lastMaintenance = null; }
        if (this._maintenanceDue === undefined) { this._maintenanceDue = null; }
        if (this._registrationIndex === undefined) { this._registrationIndex = null; }
        if (this._lineIndex === undefined) { this._lineIndex = null; }
    }

    public async addObserver$dtps_MonitoringVacuumGripperObserver(o: MonitoringVacuumGripperObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MonitoringVacuumGripper with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await super.addObserver(o);
        await this.monitoringVacuumGripperObservers.add(o);
    }

    public async addObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringVacuumGripperObserver") >= 0)) || o === null)) {
            return <any>await this.addObserver$dtps_MonitoringVacuumGripperObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMachineObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else throw new Error('invalid overload');
    }

    public async removeObserver$dtps_MonitoringVacuumGripperObserver(o: MonitoringVacuumGripperObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MonitoringVacuumGripper with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.monitoringVacuumGripperObservers.removeElement(o);
    }

    public async removeObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringVacuumGripperObserver") >= 0)) || o === null)) {
            return <any>await this.removeObserver$dtps_MonitoringVacuumGripperObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMachineObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else throw new Error('invalid overload');
    }

    public async containsObserver$dtps_MonitoringVacuumGripperObserver(o: MonitoringVacuumGripperObserver): Promise<boolean> {
        return await this.monitoringVacuumGripperObservers.contains(o);
    }

    public async containsObserver(o?: any): Promise<boolean> {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringVacuumGripperObserver") >= 0)) || o === null)) {
            return <any>await this.containsObserver$dtps_MonitoringVacuumGripperObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMachineObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else throw new Error('invalid overload');
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>MonitoringVacuumGripper){
            const monitoringVacuumGripper: MonitoringVacuumGripper = <MonitoringVacuumGripper>o;
            return (this.getGemId() === monitoringVacuumGripper.getGemId()) && (this._rotation === monitoringVacuumGripper.getRotation()) && (this._height === monitoringVacuumGripper.getHeight()) && (this._forward === monitoringVacuumGripper.getForward()) && (this._temperature === monitoringVacuumGripper.getTemperature()) && (this._rpm === monitoringVacuumGripper.getRpm()) && (this._co2PerEvent === monitoringVacuumGripper.getCo2PerEvent()) && (this._electricityKwhPerEvent === monitoringVacuumGripper.getElectricityKwhPerEvent()) && (this._registrationIndex === monitoringVacuumGripper.getRegistrationIndex()) && (this._lineIndex === monitoringVacuumGripper.getLineIndex()) && /* equals */JavaUtilUtils.equalsSync(this._name, monitoringVacuumGripper._name) && /* equals */JavaUtilUtils.equalsSync(this._displayName, monitoringVacuumGripper._displayName) && /* equals */JavaUtilUtils.equalsSync(this._mqttTopic, monitoringVacuumGripper._mqttTopic) && /* equals */JavaUtilUtils.equalsSync(this._state, monitoringVacuumGripper._state) && /* equals */JavaUtilUtils.equalsSync(this._lastMaintenance, monitoringVacuumGripper._lastMaintenance) && /* equals */JavaUtilUtils.equalsSync(this._maintenanceDue, monitoringVacuumGripper._maintenanceDue) && this._actVerticalUp === monitoringVacuumGripper.isActVerticalUp() && this._actVerticalDown === monitoringVacuumGripper.isActVerticalDown() && this._actRotRight === monitoringVacuumGripper.isActRotRight() && this._actRotLeft === monitoringVacuumGripper.isActRotLeft() && this._actArmOut === monitoringVacuumGripper.isActArmOut() && this._actArmIn === monitoringVacuumGripper.isActArmIn() && this._compressorOn === monitoringVacuumGripper.isCompressorOn() && this._valve === monitoringVacuumGripper.isValve() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public isActVerticalUp(): boolean {
        return this._actVerticalUp;
    }

    public async setActVerticalUp$java_lang_Boolean(_actVerticalUp: boolean) {
        await this.setActVerticalUp$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actVerticalUp, NotificationScope.ALL);
    }

    public async setActVerticalUp$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actVerticalUp: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actVerticalUp;
        this._actVerticalUp = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actVerticalUp));
        this.setActVerticalUpPresent(true);
        this.checkActVerticalUp();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActVerticalUp(<MonitoringVacuumGripper><unknown>this, oldValue, _actVerticalUp, scope)
        })(oldValue));
    }

    public async setActVerticalUp(_actVerticalUp?: any, scope?: any) {
        if (((typeof _actVerticalUp === 'boolean') || _actVerticalUp === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActVerticalUp$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actVerticalUp, scope);
        } else if (((typeof _actVerticalUp === 'boolean') || _actVerticalUp === null) && scope === undefined) {
            return <any>await this.setActVerticalUp$java_lang_Boolean(_actVerticalUp);
        } else throw new Error('invalid overload');
    }

    public setActVerticalUpPresent(val: boolean) {
    }

    public isActVerticalDown(): boolean {
        return this._actVerticalDown;
    }

    public async setActVerticalDown$java_lang_Boolean(_actVerticalDown: boolean) {
        await this.setActVerticalDown$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actVerticalDown, NotificationScope.ALL);
    }

    public async setActVerticalDown$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actVerticalDown: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actVerticalDown;
        this._actVerticalDown = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actVerticalDown));
        this.setActVerticalDownPresent(true);
        this.checkActVerticalDown();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActVerticalDown(<MonitoringVacuumGripper><unknown>this, oldValue, _actVerticalDown, scope)
        })(oldValue));
    }

    public async setActVerticalDown(_actVerticalDown?: any, scope?: any) {
        if (((typeof _actVerticalDown === 'boolean') || _actVerticalDown === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActVerticalDown$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actVerticalDown, scope);
        } else if (((typeof _actVerticalDown === 'boolean') || _actVerticalDown === null) && scope === undefined) {
            return <any>await this.setActVerticalDown$java_lang_Boolean(_actVerticalDown);
        } else throw new Error('invalid overload');
    }

    public setActVerticalDownPresent(val: boolean) {
    }

    public isActRotRight(): boolean {
        return this._actRotRight;
    }

    public async setActRotRight$java_lang_Boolean(_actRotRight: boolean) {
        await this.setActRotRight$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actRotRight, NotificationScope.ALL);
    }

    public async setActRotRight$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actRotRight: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actRotRight;
        this._actRotRight = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actRotRight));
        this.setActRotRightPresent(true);
        this.checkActRotRight();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActRotRight(<MonitoringVacuumGripper><unknown>this, oldValue, _actRotRight, scope)
        })(oldValue));
    }

    public async setActRotRight(_actRotRight?: any, scope?: any) {
        if (((typeof _actRotRight === 'boolean') || _actRotRight === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActRotRight$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actRotRight, scope);
        } else if (((typeof _actRotRight === 'boolean') || _actRotRight === null) && scope === undefined) {
            return <any>await this.setActRotRight$java_lang_Boolean(_actRotRight);
        } else throw new Error('invalid overload');
    }

    public setActRotRightPresent(val: boolean) {
    }

    public isActRotLeft(): boolean {
        return this._actRotLeft;
    }

    public async setActRotLeft$java_lang_Boolean(_actRotLeft: boolean) {
        await this.setActRotLeft$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actRotLeft, NotificationScope.ALL);
    }

    public async setActRotLeft$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actRotLeft: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actRotLeft;
        this._actRotLeft = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actRotLeft));
        this.setActRotLeftPresent(true);
        this.checkActRotLeft();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActRotLeft(<MonitoringVacuumGripper><unknown>this, oldValue, _actRotLeft, scope)
        })(oldValue));
    }

    public async setActRotLeft(_actRotLeft?: any, scope?: any) {
        if (((typeof _actRotLeft === 'boolean') || _actRotLeft === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActRotLeft$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actRotLeft, scope);
        } else if (((typeof _actRotLeft === 'boolean') || _actRotLeft === null) && scope === undefined) {
            return <any>await this.setActRotLeft$java_lang_Boolean(_actRotLeft);
        } else throw new Error('invalid overload');
    }

    public setActRotLeftPresent(val: boolean) {
    }

    public isActArmOut(): boolean {
        return this._actArmOut;
    }

    public async setActArmOut$java_lang_Boolean(_actArmOut: boolean) {
        await this.setActArmOut$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actArmOut, NotificationScope.ALL);
    }

    public async setActArmOut$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actArmOut: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actArmOut;
        this._actArmOut = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actArmOut));
        this.setActArmOutPresent(true);
        this.checkActArmOut();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActArmOut(<MonitoringVacuumGripper><unknown>this, oldValue, _actArmOut, scope)
        })(oldValue));
    }

    public async setActArmOut(_actArmOut?: any, scope?: any) {
        if (((typeof _actArmOut === 'boolean') || _actArmOut === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActArmOut$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actArmOut, scope);
        } else if (((typeof _actArmOut === 'boolean') || _actArmOut === null) && scope === undefined) {
            return <any>await this.setActArmOut$java_lang_Boolean(_actArmOut);
        } else throw new Error('invalid overload');
    }

    public setActArmOutPresent(val: boolean) {
    }

    public isActArmIn(): boolean {
        return this._actArmIn;
    }

    public async setActArmIn$java_lang_Boolean(_actArmIn: boolean) {
        await this.setActArmIn$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actArmIn, NotificationScope.ALL);
    }

    public async setActArmIn$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actArmIn: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actArmIn;
        this._actArmIn = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actArmIn));
        this.setActArmInPresent(true);
        this.checkActArmIn();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActArmIn(<MonitoringVacuumGripper><unknown>this, oldValue, _actArmIn, scope)
        })(oldValue));
    }

    public async setActArmIn(_actArmIn?: any, scope?: any) {
        if (((typeof _actArmIn === 'boolean') || _actArmIn === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActArmIn$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actArmIn, scope);
        } else if (((typeof _actArmIn === 'boolean') || _actArmIn === null) && scope === undefined) {
            return <any>await this.setActArmIn$java_lang_Boolean(_actArmIn);
        } else throw new Error('invalid overload');
    }

    public setActArmInPresent(val: boolean) {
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
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCompressorOn(<MonitoringVacuumGripper><unknown>this, oldValue, _compressorOn, scope)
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

    public isValve(): boolean {
        return this._valve;
    }

    public async setValve$java_lang_Boolean(_valve: boolean) {
        await this.setValve$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_valve, NotificationScope.ALL);
    }

    public async setValve$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_valve: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._valve;
        this._valve = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_valve));
        this.setValvePresent(true);
        this.checkValve();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetValve(<MonitoringVacuumGripper><unknown>this, oldValue, _valve, scope)
        })(oldValue));
    }

    public async setValve(_valve?: any, scope?: any) {
        if (((typeof _valve === 'boolean') || _valve === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setValve$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_valve, scope);
        } else if (((typeof _valve === 'boolean') || _valve === null) && scope === undefined) {
            return <any>await this.setValve$java_lang_Boolean(_valve);
        } else throw new Error('invalid overload');
    }

    public setValvePresent(val: boolean) {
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
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRotation(<MonitoringVacuumGripper><unknown>this, oldValue, _rotation, scope)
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
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetHeight(<MonitoringVacuumGripper><unknown>this, oldValue, _height, scope)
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
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetForward(<MonitoringVacuumGripper><unknown>this, oldValue, _forward, scope)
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

    public getName(): string {
        return this._name;
    }

    public async setName$java_lang_String(_name: string) {
        await this.setName$java_lang_String$umlp_backendrte_common_NotificationScope(_name, NotificationScope.ALL);
    }

    public async setName$java_lang_String$umlp_backendrte_common_NotificationScope(_name: string, scope: NotificationScope) {
        const oldValue: string = this._name;
        this._name = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_name));
        this.setNamePresent(true);
        this.checkName();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetName(<MonitoringVacuumGripper><unknown>this, oldValue, _name, scope)
        })(oldValue));
    }

    public async setName(_name?: any, scope?: any) {
        if (((typeof _name === 'string') || _name === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setName$java_lang_String$umlp_backendrte_common_NotificationScope(_name, scope);
        } else if (((typeof _name === 'string') || _name === null) && scope === undefined) {
            return <any>await this.setName$java_lang_String(_name);
        } else throw new Error('invalid overload');
    }

    public setNamePresent(val: boolean) {
    }

    public getDisplayName(): string {
        return this._displayName;
    }

    public async setDisplayName$java_lang_String(_displayName: string) {
        await this.setDisplayName$java_lang_String$umlp_backendrte_common_NotificationScope(_displayName, NotificationScope.ALL);
    }

    public async setDisplayName$java_lang_String$umlp_backendrte_common_NotificationScope(_displayName: string, scope: NotificationScope) {
        const oldValue: string = this._displayName;
        this._displayName = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_displayName));
        this.setDisplayNamePresent(true);
        this.checkDisplayName();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetDisplayName(<MonitoringVacuumGripper><unknown>this, oldValue, _displayName, scope)
        })(oldValue));
    }

    public async setDisplayName(_displayName?: any, scope?: any) {
        if (((typeof _displayName === 'string') || _displayName === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setDisplayName$java_lang_String$umlp_backendrte_common_NotificationScope(_displayName, scope);
        } else if (((typeof _displayName === 'string') || _displayName === null) && scope === undefined) {
            return <any>await this.setDisplayName$java_lang_String(_displayName);
        } else throw new Error('invalid overload');
    }

    public setDisplayNamePresent(val: boolean) {
    }

    public getMqttTopic(): string {
        return this._mqttTopic;
    }

    public async setMqttTopic$java_lang_String(_mqttTopic: string) {
        await this.setMqttTopic$java_lang_String$umlp_backendrte_common_NotificationScope(_mqttTopic, NotificationScope.ALL);
    }

    public async setMqttTopic$java_lang_String$umlp_backendrte_common_NotificationScope(_mqttTopic: string, scope: NotificationScope) {
        const oldValue: string = this._mqttTopic;
        this._mqttTopic = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_mqttTopic));
        this.setMqttTopicPresent(true);
        this.checkMqttTopic();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMqttTopic(<MonitoringVacuumGripper><unknown>this, oldValue, _mqttTopic, scope)
        })(oldValue));
    }

    public async setMqttTopic(_mqttTopic?: any, scope?: any) {
        if (((typeof _mqttTopic === 'string') || _mqttTopic === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setMqttTopic$java_lang_String$umlp_backendrte_common_NotificationScope(_mqttTopic, scope);
        } else if (((typeof _mqttTopic === 'string') || _mqttTopic === null) && scope === undefined) {
            return <any>await this.setMqttTopic$java_lang_String(_mqttTopic);
        } else throw new Error('invalid overload');
    }

    public setMqttTopicPresent(val: boolean) {
    }

    public getState(): MachineState {
        return this._state;
    }

    public async setState$dtps_MachineState(_state: MachineState) {
        await this.setState$dtps_MachineState$umlp_backendrte_common_NotificationScope(_state, NotificationScope.ALL);
    }

    public async setState$dtps_MachineState$umlp_backendrte_common_NotificationScope(_state: MachineState, scope: NotificationScope) {
        const oldValue: MachineState = this._state;
        this._state = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_state));
        this.setStatePresent(true);
        this.checkState();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetState(<MonitoringVacuumGripper><unknown>this, oldValue, _state, scope)
        })(oldValue));
    }

    public async setState(_state?: any, scope?: any) {
        if (((typeof _state === 'number') || _state === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setState$dtps_MachineState$umlp_backendrte_common_NotificationScope(_state, scope);
        } else if (((typeof _state === 'number') || _state === null) && scope === undefined) {
            return <any>await this.setState$dtps_MachineState(_state);
        } else throw new Error('invalid overload');
    }

    public setStatePresent(val: boolean) {
    }

    public getTemperature(): number {
        return this._temperature;
    }

    public async setTemperature$java_lang_Double(_temperature: number) {
        await this.setTemperature$java_lang_Double$umlp_backendrte_common_NotificationScope(_temperature, NotificationScope.ALL);
    }

    public async setTemperature$java_lang_Double$umlp_backendrte_common_NotificationScope(_temperature: number, scope: NotificationScope) {
        const oldValue: number = this._temperature;
        this._temperature = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_temperature));
        this.setTemperaturePresent(true);
        this.checkTemperature();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTemperature(<MonitoringVacuumGripper><unknown>this, oldValue, _temperature, scope)
        })(oldValue));
    }

    public async setTemperature(_temperature?: any, scope?: any) {
        if (((typeof _temperature === 'number') || _temperature === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTemperature$java_lang_Double$umlp_backendrte_common_NotificationScope(_temperature, scope);
        } else if (((typeof _temperature === 'number') || _temperature === null) && scope === undefined) {
            return <any>await this.setTemperature$java_lang_Double(_temperature);
        } else throw new Error('invalid overload');
    }

    public setTemperaturePresent(val: boolean) {
    }

    public getRpm(): number {
        return this._rpm;
    }

    public async setRpm$java_lang_Integer(_rpm: number) {
        await this.setRpm$java_lang_Integer$umlp_backendrte_common_NotificationScope(_rpm, NotificationScope.ALL);
    }

    public async setRpm$java_lang_Integer$umlp_backendrte_common_NotificationScope(_rpm: number, scope: NotificationScope) {
        const oldValue: number = this._rpm;
        this._rpm = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_rpm));
        this.setRpmPresent(true);
        this.checkRpm();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRpm(<MonitoringVacuumGripper><unknown>this, oldValue, _rpm, scope)
        })(oldValue));
    }

    public async setRpm(_rpm?: any, scope?: any) {
        if (((typeof _rpm === 'number') || _rpm === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRpm$java_lang_Integer$umlp_backendrte_common_NotificationScope(_rpm, scope);
        } else if (((typeof _rpm === 'number') || _rpm === null) && scope === undefined) {
            return <any>await this.setRpm$java_lang_Integer(_rpm);
        } else throw new Error('invalid overload');
    }

    public setRpmPresent(val: boolean) {
    }

    public getCo2PerEvent(): number {
        return this._co2PerEvent;
    }

    public async setCo2PerEvent$java_lang_Double(_co2PerEvent: number) {
        await this.setCo2PerEvent$java_lang_Double$umlp_backendrte_common_NotificationScope(_co2PerEvent, NotificationScope.ALL);
    }

    public async setCo2PerEvent$java_lang_Double$umlp_backendrte_common_NotificationScope(_co2PerEvent: number, scope: NotificationScope) {
        const oldValue: number = this._co2PerEvent;
        this._co2PerEvent = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_co2PerEvent));
        this.setCo2PerEventPresent(true);
        this.checkCo2PerEvent();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCo2PerEvent(<MonitoringVacuumGripper><unknown>this, oldValue, _co2PerEvent, scope)
        })(oldValue));
    }

    public async setCo2PerEvent(_co2PerEvent?: any, scope?: any) {
        if (((typeof _co2PerEvent === 'number') || _co2PerEvent === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCo2PerEvent$java_lang_Double$umlp_backendrte_common_NotificationScope(_co2PerEvent, scope);
        } else if (((typeof _co2PerEvent === 'number') || _co2PerEvent === null) && scope === undefined) {
            return <any>await this.setCo2PerEvent$java_lang_Double(_co2PerEvent);
        } else throw new Error('invalid overload');
    }

    public setCo2PerEventPresent(val: boolean) {
    }

    public getElectricityKwhPerEvent(): number {
        return this._electricityKwhPerEvent;
    }

    public async setElectricityKwhPerEvent$java_lang_Double(_electricityKwhPerEvent: number) {
        await this.setElectricityKwhPerEvent$java_lang_Double$umlp_backendrte_common_NotificationScope(_electricityKwhPerEvent, NotificationScope.ALL);
    }

    public async setElectricityKwhPerEvent$java_lang_Double$umlp_backendrte_common_NotificationScope(_electricityKwhPerEvent: number, scope: NotificationScope) {
        const oldValue: number = this._electricityKwhPerEvent;
        this._electricityKwhPerEvent = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_electricityKwhPerEvent));
        this.setElectricityKwhPerEventPresent(true);
        this.checkElectricityKwhPerEvent();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetElectricityKwhPerEvent(<MonitoringVacuumGripper><unknown>this, oldValue, _electricityKwhPerEvent, scope)
        })(oldValue));
    }

    public async setElectricityKwhPerEvent(_electricityKwhPerEvent?: any, scope?: any) {
        if (((typeof _electricityKwhPerEvent === 'number') || _electricityKwhPerEvent === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setElectricityKwhPerEvent$java_lang_Double$umlp_backendrte_common_NotificationScope(_electricityKwhPerEvent, scope);
        } else if (((typeof _electricityKwhPerEvent === 'number') || _electricityKwhPerEvent === null) && scope === undefined) {
            return <any>await this.setElectricityKwhPerEvent$java_lang_Double(_electricityKwhPerEvent);
        } else throw new Error('invalid overload');
    }

    public setElectricityKwhPerEventPresent(val: boolean) {
    }

    public getLastMaintenance(): string {
        return this._lastMaintenance;
    }

    public async setLastMaintenance$java_lang_String(_lastMaintenance: string) {
        await this.setLastMaintenance$java_lang_String$umlp_backendrte_common_NotificationScope(_lastMaintenance, NotificationScope.ALL);
    }

    public async setLastMaintenance$java_lang_String$umlp_backendrte_common_NotificationScope(_lastMaintenance: string, scope: NotificationScope) {
        const oldValue: string = this._lastMaintenance;
        this._lastMaintenance = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_lastMaintenance));
        this.setLastMaintenancePresent(true);
        this.checkLastMaintenance();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetLastMaintenance(<MonitoringVacuumGripper><unknown>this, oldValue, _lastMaintenance, scope)
        })(oldValue));
    }

    public async setLastMaintenance(_lastMaintenance?: any, scope?: any) {
        if (((typeof _lastMaintenance === 'string') || _lastMaintenance === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setLastMaintenance$java_lang_String$umlp_backendrte_common_NotificationScope(_lastMaintenance, scope);
        } else if (((typeof _lastMaintenance === 'string') || _lastMaintenance === null) && scope === undefined) {
            return <any>await this.setLastMaintenance$java_lang_String(_lastMaintenance);
        } else throw new Error('invalid overload');
    }

    public setLastMaintenancePresent(val: boolean) {
    }

    public getMaintenanceDue(): string {
        return this._maintenanceDue;
    }

    public async setMaintenanceDue$java_lang_String(_maintenanceDue: string) {
        await this.setMaintenanceDue$java_lang_String$umlp_backendrte_common_NotificationScope(_maintenanceDue, NotificationScope.ALL);
    }

    public async setMaintenanceDue$java_lang_String$umlp_backendrte_common_NotificationScope(_maintenanceDue: string, scope: NotificationScope) {
        const oldValue: string = this._maintenanceDue;
        this._maintenanceDue = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_maintenanceDue));
        this.setMaintenanceDuePresent(true);
        this.checkMaintenanceDue();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMaintenanceDue(<MonitoringVacuumGripper><unknown>this, oldValue, _maintenanceDue, scope)
        })(oldValue));
    }

    public async setMaintenanceDue(_maintenanceDue?: any, scope?: any) {
        if (((typeof _maintenanceDue === 'string') || _maintenanceDue === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setMaintenanceDue$java_lang_String$umlp_backendrte_common_NotificationScope(_maintenanceDue, scope);
        } else if (((typeof _maintenanceDue === 'string') || _maintenanceDue === null) && scope === undefined) {
            return <any>await this.setMaintenanceDue$java_lang_String(_maintenanceDue);
        } else throw new Error('invalid overload');
    }

    public setMaintenanceDuePresent(val: boolean) {
    }

    public getRegistrationIndex(): number {
        return this._registrationIndex;
    }

    public async setRegistrationIndex$java_lang_Integer(_registrationIndex: number) {
        await this.setRegistrationIndex$java_lang_Integer$umlp_backendrte_common_NotificationScope(_registrationIndex, NotificationScope.ALL);
    }

    public async setRegistrationIndex$java_lang_Integer$umlp_backendrte_common_NotificationScope(_registrationIndex: number, scope: NotificationScope) {
        const oldValue: number = this._registrationIndex;
        this._registrationIndex = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_registrationIndex));
        this.setRegistrationIndexPresent(true);
        this.checkRegistrationIndex();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRegistrationIndex(<MonitoringVacuumGripper><unknown>this, oldValue, _registrationIndex, scope)
        })(oldValue));
    }

    public async setRegistrationIndex(_registrationIndex?: any, scope?: any) {
        if (((typeof _registrationIndex === 'number') || _registrationIndex === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRegistrationIndex$java_lang_Integer$umlp_backendrte_common_NotificationScope(_registrationIndex, scope);
        } else if (((typeof _registrationIndex === 'number') || _registrationIndex === null) && scope === undefined) {
            return <any>await this.setRegistrationIndex$java_lang_Integer(_registrationIndex);
        } else throw new Error('invalid overload');
    }

    public setRegistrationIndexPresent(val: boolean) {
    }

    public getLineIndex(): number {
        return this._lineIndex;
    }

    public async setLineIndex$java_lang_Integer(_lineIndex: number) {
        await this.setLineIndex$java_lang_Integer$umlp_backendrte_common_NotificationScope(_lineIndex, NotificationScope.ALL);
    }

    public async setLineIndex$java_lang_Integer$umlp_backendrte_common_NotificationScope(_lineIndex: number, scope: NotificationScope) {
        const oldValue: number = this._lineIndex;
        this._lineIndex = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_lineIndex));
        this.setLineIndexPresent(true);
        this.checkLineIndex();
        this.monitoringVacuumGripperObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetLineIndex(<MonitoringVacuumGripper><unknown>this, oldValue, _lineIndex, scope)
        })(oldValue));
    }

    public async setLineIndex(_lineIndex?: any, scope?: any) {
        if (((typeof _lineIndex === 'number') || _lineIndex === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setLineIndex$java_lang_Integer$umlp_backendrte_common_NotificationScope(_lineIndex, scope);
        } else if (((typeof _lineIndex === 'number') || _lineIndex === null) && scope === undefined) {
            return <any>await this.setLineIndex$java_lang_Integer(_lineIndex);
        } else throw new Error('invalid overload');
    }

    public setLineIndexPresent(val: boolean) {
    }

    checkActVerticalUp(): boolean {
        let res: boolean = true;
        if (this._actVerticalUp == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportActVerticalUpInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkActVerticalDown(): boolean {
        let res: boolean = true;
        if (this._actVerticalDown == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportActVerticalDownInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkActRotRight(): boolean {
        let res: boolean = true;
        if (this._actRotRight == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportActRotRightInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkActRotLeft(): boolean {
        let res: boolean = true;
        if (this._actRotLeft == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportActRotLeftInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkActArmOut(): boolean {
        let res: boolean = true;
        if (this._actArmOut == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportActArmOutInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkActArmIn(): boolean {
        let res: boolean = true;
        if (this._actArmIn == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportActArmInInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkCompressorOn(): boolean {
        let res: boolean = true;
        if (this._compressorOn == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportCompressorOnInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkValve(): boolean {
        let res: boolean = true;
        if (this._valve == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportValveInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkRotation(): boolean {
        let res: boolean = true;
        if (this._rotation == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportRotationInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkHeight(): boolean {
        let res: boolean = true;
        if (this._height == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportHeightInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkForward(): boolean {
        let res: boolean = true;
        if (this._forward == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportForwardInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkName(): boolean {
        let res: boolean = true;
        if (this._name == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportNameInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkDisplayName(): boolean {
        let res: boolean = true;
        if (this._displayName == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportDisplayNameInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkMqttTopic(): boolean {
        let res: boolean = true;
        if (this._mqttTopic == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportMqttTopicInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkState(): boolean {
        let res: boolean = true;
        if (this._state == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportStateInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkTemperature(): boolean {
        let res: boolean = true;
        if (this._temperature == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportTemperatureInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkRpm(): boolean {
        let res: boolean = true;
        if (this._rpm == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportRpmInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkCo2PerEvent(): boolean {
        let res: boolean = true;
        if (this._co2PerEvent == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportCo2PerEventInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkElectricityKwhPerEvent(): boolean {
        let res: boolean = true;
        if (this._electricityKwhPerEvent == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportElectricityKwhPerEventInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkLastMaintenance(): boolean {
        let res: boolean = true;
        if (this._lastMaintenance == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportLastMaintenanceInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkMaintenanceDue(): boolean {
        let res: boolean = true;
        if (this._maintenanceDue == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportMaintenanceDueInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkRegistrationIndex(): boolean {
        let res: boolean = true;
        if (this._registrationIndex == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportRegistrationIndexInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    checkLineIndex(): boolean {
        let res: boolean = true;
        if (this._lineIndex == null){
            res = false;
            MonitoringVacuumGripperErrorCollector.reportLineIndexInvalid(<MonitoringVacuumGripper><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getCo2PerEventValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getForwardValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getDisplayNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRotationValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getLineIndexValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActVerticalUpValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActVerticalDownValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getMqttTopicValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRegistrationIndexValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActRotLeftValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRpmValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getLastMaintenanceValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getMaintenanceDueValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCompressorOnValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getTemperatureValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActArmInValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getStateValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getElectricityKwhPerEventValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActRotRightValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getValveValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActArmOutValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getHeightValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "MonitoringVacuumGripper";
}
MonitoringVacuumGripper["__class"] = "dtps.MonitoringVacuumGripper";
MonitoringVacuumGripper["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MonitoringMachineObserver } from 'dtps/MonitoringMachineObserver';


import { MonitoringVacuumGripperErrorCollector } from 'dtps/MonitoringVacuumGripperErrorCollector';


import { MonitoringVacuumGripperObserver } from 'dtps/MonitoringVacuumGripperObserver';


import { MachineState } from 'dtps/MachineState';

