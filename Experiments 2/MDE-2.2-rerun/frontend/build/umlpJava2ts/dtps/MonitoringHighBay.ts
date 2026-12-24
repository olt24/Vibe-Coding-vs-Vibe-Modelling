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

export class MonitoringHighBay extends MonitoringMachine implements GemIdentifiable, GemBuildable {
    monitoringHighBayObservers: IUMLPList<MonitoringHighBayObserver>;

    _actDown: boolean;

    _actUp: boolean;

    _actCantileverForward: boolean;

    _actCantileverBackward: boolean;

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
        this.monitoringHighBayObservers = <any>(new UMLPArrayList());
        this._actDown = false;
        this._actUp = false;
        this._actCantileverForward = false;
        this._actCantileverBackward = false;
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

    public async addObserver$dtps_MonitoringHighBayObserver(o: MonitoringHighBayObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MonitoringHighBay with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await super.addObserver(o);
        await this.monitoringHighBayObservers.add(o);
    }

    public async addObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringHighBayObserver") >= 0)) || o === null)) {
            return <any>await this.addObserver$dtps_MonitoringHighBayObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMachineObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else throw new Error('invalid overload');
    }

    public async removeObserver$dtps_MonitoringHighBayObserver(o: MonitoringHighBayObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MonitoringHighBay with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.monitoringHighBayObservers.removeElement(o);
    }

    public async removeObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringHighBayObserver") >= 0)) || o === null)) {
            return <any>await this.removeObserver$dtps_MonitoringHighBayObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMachineObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else throw new Error('invalid overload');
    }

    public async containsObserver$dtps_MonitoringHighBayObserver(o: MonitoringHighBayObserver): Promise<boolean> {
        return await this.monitoringHighBayObservers.contains(o);
    }

    public async containsObserver(o?: any): Promise<boolean> {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringHighBayObserver") >= 0)) || o === null)) {
            return <any>await this.containsObserver$dtps_MonitoringHighBayObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMachineObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else throw new Error('invalid overload');
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>MonitoringHighBay){
            const monitoringHighBay: MonitoringHighBay = <MonitoringHighBay>o;
            return (this.getGemId() === monitoringHighBay.getGemId()) && (this._temperature === monitoringHighBay.getTemperature()) && (this._rpm === monitoringHighBay.getRpm()) && (this._co2PerEvent === monitoringHighBay.getCo2PerEvent()) && (this._electricityKwhPerEvent === monitoringHighBay.getElectricityKwhPerEvent()) && (this._registrationIndex === monitoringHighBay.getRegistrationIndex()) && (this._lineIndex === monitoringHighBay.getLineIndex()) && /* equals */JavaUtilUtils.equalsSync(this._name, monitoringHighBay._name) && /* equals */JavaUtilUtils.equalsSync(this._displayName, monitoringHighBay._displayName) && /* equals */JavaUtilUtils.equalsSync(this._mqttTopic, monitoringHighBay._mqttTopic) && /* equals */JavaUtilUtils.equalsSync(this._state, monitoringHighBay._state) && /* equals */JavaUtilUtils.equalsSync(this._lastMaintenance, monitoringHighBay._lastMaintenance) && /* equals */JavaUtilUtils.equalsSync(this._maintenanceDue, monitoringHighBay._maintenanceDue) && this._actDown === monitoringHighBay.isActDown() && this._actUp === monitoringHighBay.isActUp() && this._actCantileverForward === monitoringHighBay.isActCantileverForward() && this._actCantileverBackward === monitoringHighBay.isActCantileverBackward() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public isActDown(): boolean {
        return this._actDown;
    }

    public async setActDown$java_lang_Boolean(_actDown: boolean) {
        await this.setActDown$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actDown, NotificationScope.ALL);
    }

    public async setActDown$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actDown: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actDown;
        this._actDown = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actDown));
        this.setActDownPresent(true);
        this.checkActDown();
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActDown(<MonitoringHighBay><unknown>this, oldValue, _actDown, scope)
        })(oldValue));
    }

    public async setActDown(_actDown?: any, scope?: any) {
        if (((typeof _actDown === 'boolean') || _actDown === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActDown$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actDown, scope);
        } else if (((typeof _actDown === 'boolean') || _actDown === null) && scope === undefined) {
            return <any>await this.setActDown$java_lang_Boolean(_actDown);
        } else throw new Error('invalid overload');
    }

    public setActDownPresent(val: boolean) {
    }

    public isActUp(): boolean {
        return this._actUp;
    }

    public async setActUp$java_lang_Boolean(_actUp: boolean) {
        await this.setActUp$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actUp, NotificationScope.ALL);
    }

    public async setActUp$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actUp: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actUp;
        this._actUp = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actUp));
        this.setActUpPresent(true);
        this.checkActUp();
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActUp(<MonitoringHighBay><unknown>this, oldValue, _actUp, scope)
        })(oldValue));
    }

    public async setActUp(_actUp?: any, scope?: any) {
        if (((typeof _actUp === 'boolean') || _actUp === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActUp$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actUp, scope);
        } else if (((typeof _actUp === 'boolean') || _actUp === null) && scope === undefined) {
            return <any>await this.setActUp$java_lang_Boolean(_actUp);
        } else throw new Error('invalid overload');
    }

    public setActUpPresent(val: boolean) {
    }

    public isActCantileverForward(): boolean {
        return this._actCantileverForward;
    }

    public async setActCantileverForward$java_lang_Boolean(_actCantileverForward: boolean) {
        await this.setActCantileverForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actCantileverForward, NotificationScope.ALL);
    }

    public async setActCantileverForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actCantileverForward: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actCantileverForward;
        this._actCantileverForward = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actCantileverForward));
        this.setActCantileverForwardPresent(true);
        this.checkActCantileverForward();
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActCantileverForward(<MonitoringHighBay><unknown>this, oldValue, _actCantileverForward, scope)
        })(oldValue));
    }

    public async setActCantileverForward(_actCantileverForward?: any, scope?: any) {
        if (((typeof _actCantileverForward === 'boolean') || _actCantileverForward === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActCantileverForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actCantileverForward, scope);
        } else if (((typeof _actCantileverForward === 'boolean') || _actCantileverForward === null) && scope === undefined) {
            return <any>await this.setActCantileverForward$java_lang_Boolean(_actCantileverForward);
        } else throw new Error('invalid overload');
    }

    public setActCantileverForwardPresent(val: boolean) {
    }

    public isActCantileverBackward(): boolean {
        return this._actCantileverBackward;
    }

    public async setActCantileverBackward$java_lang_Boolean(_actCantileverBackward: boolean) {
        await this.setActCantileverBackward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actCantileverBackward, NotificationScope.ALL);
    }

    public async setActCantileverBackward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actCantileverBackward: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actCantileverBackward;
        this._actCantileverBackward = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actCantileverBackward));
        this.setActCantileverBackwardPresent(true);
        this.checkActCantileverBackward();
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActCantileverBackward(<MonitoringHighBay><unknown>this, oldValue, _actCantileverBackward, scope)
        })(oldValue));
    }

    public async setActCantileverBackward(_actCantileverBackward?: any, scope?: any) {
        if (((typeof _actCantileverBackward === 'boolean') || _actCantileverBackward === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActCantileverBackward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actCantileverBackward, scope);
        } else if (((typeof _actCantileverBackward === 'boolean') || _actCantileverBackward === null) && scope === undefined) {
            return <any>await this.setActCantileverBackward$java_lang_Boolean(_actCantileverBackward);
        } else throw new Error('invalid overload');
    }

    public setActCantileverBackwardPresent(val: boolean) {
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
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetName(<MonitoringHighBay><unknown>this, oldValue, _name, scope)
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
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetDisplayName(<MonitoringHighBay><unknown>this, oldValue, _displayName, scope)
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
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMqttTopic(<MonitoringHighBay><unknown>this, oldValue, _mqttTopic, scope)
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
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetState(<MonitoringHighBay><unknown>this, oldValue, _state, scope)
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
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTemperature(<MonitoringHighBay><unknown>this, oldValue, _temperature, scope)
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
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRpm(<MonitoringHighBay><unknown>this, oldValue, _rpm, scope)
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
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCo2PerEvent(<MonitoringHighBay><unknown>this, oldValue, _co2PerEvent, scope)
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
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetElectricityKwhPerEvent(<MonitoringHighBay><unknown>this, oldValue, _electricityKwhPerEvent, scope)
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
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetLastMaintenance(<MonitoringHighBay><unknown>this, oldValue, _lastMaintenance, scope)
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
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMaintenanceDue(<MonitoringHighBay><unknown>this, oldValue, _maintenanceDue, scope)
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
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRegistrationIndex(<MonitoringHighBay><unknown>this, oldValue, _registrationIndex, scope)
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
        this.monitoringHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetLineIndex(<MonitoringHighBay><unknown>this, oldValue, _lineIndex, scope)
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

    checkActDown(): boolean {
        let res: boolean = true;
        if (this._actDown == null){
            res = false;
            MonitoringHighBayErrorCollector.reportActDownInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkActUp(): boolean {
        let res: boolean = true;
        if (this._actUp == null){
            res = false;
            MonitoringHighBayErrorCollector.reportActUpInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkActCantileverForward(): boolean {
        let res: boolean = true;
        if (this._actCantileverForward == null){
            res = false;
            MonitoringHighBayErrorCollector.reportActCantileverForwardInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkActCantileverBackward(): boolean {
        let res: boolean = true;
        if (this._actCantileverBackward == null){
            res = false;
            MonitoringHighBayErrorCollector.reportActCantileverBackwardInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkName(): boolean {
        let res: boolean = true;
        if (this._name == null){
            res = false;
            MonitoringHighBayErrorCollector.reportNameInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkDisplayName(): boolean {
        let res: boolean = true;
        if (this._displayName == null){
            res = false;
            MonitoringHighBayErrorCollector.reportDisplayNameInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkMqttTopic(): boolean {
        let res: boolean = true;
        if (this._mqttTopic == null){
            res = false;
            MonitoringHighBayErrorCollector.reportMqttTopicInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkState(): boolean {
        let res: boolean = true;
        if (this._state == null){
            res = false;
            MonitoringHighBayErrorCollector.reportStateInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkTemperature(): boolean {
        let res: boolean = true;
        if (this._temperature == null){
            res = false;
            MonitoringHighBayErrorCollector.reportTemperatureInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkRpm(): boolean {
        let res: boolean = true;
        if (this._rpm == null){
            res = false;
            MonitoringHighBayErrorCollector.reportRpmInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkCo2PerEvent(): boolean {
        let res: boolean = true;
        if (this._co2PerEvent == null){
            res = false;
            MonitoringHighBayErrorCollector.reportCo2PerEventInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkElectricityKwhPerEvent(): boolean {
        let res: boolean = true;
        if (this._electricityKwhPerEvent == null){
            res = false;
            MonitoringHighBayErrorCollector.reportElectricityKwhPerEventInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkLastMaintenance(): boolean {
        let res: boolean = true;
        if (this._lastMaintenance == null){
            res = false;
            MonitoringHighBayErrorCollector.reportLastMaintenanceInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkMaintenanceDue(): boolean {
        let res: boolean = true;
        if (this._maintenanceDue == null){
            res = false;
            MonitoringHighBayErrorCollector.reportMaintenanceDueInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkRegistrationIndex(): boolean {
        let res: boolean = true;
        if (this._registrationIndex == null){
            res = false;
            MonitoringHighBayErrorCollector.reportRegistrationIndexInvalid(<MonitoringHighBay><unknown>this);
        }
        return res;
    }

    checkLineIndex(): boolean {
        let res: boolean = true;
        if (this._lineIndex == null){
            res = false;
            MonitoringHighBayErrorCollector.reportLineIndexInvalid(<MonitoringHighBay><unknown>this);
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

    public getDisplayNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getLineIndexValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActUpValidationError(): (ValidationError | null) {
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

    public getActCantileverBackwardValidationError(): (ValidationError | null) {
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

    public getActCantileverForwardValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActDownValidationError(): (ValidationError | null) {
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

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "MonitoringHighBay";
}
MonitoringHighBay["__class"] = "dtps.MonitoringHighBay";
MonitoringHighBay["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MonitoringMachineObserver } from 'dtps/MonitoringMachineObserver';


import { MonitoringHighBayErrorCollector } from 'dtps/MonitoringHighBayErrorCollector';


import { MonitoringHighBayObserver } from 'dtps/MonitoringHighBayObserver';


import { MachineState } from 'dtps/MachineState';

