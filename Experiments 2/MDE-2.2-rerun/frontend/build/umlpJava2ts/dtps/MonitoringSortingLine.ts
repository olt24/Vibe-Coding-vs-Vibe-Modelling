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

export class MonitoringSortingLine extends MonitoringMachine implements GemIdentifiable, GemBuildable {
    monitoringSortingLineObservers: IUMLPList<MonitoringSortingLineObserver>;

    _conveyorRunning: boolean;

    _compressorRunning: boolean;

    _actRedEjector: boolean;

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
        this.monitoringSortingLineObservers = <any>(new UMLPArrayList());
        this._conveyorRunning = false;
        this._compressorRunning = false;
        this._actRedEjector = false;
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

    public async addObserver$dtps_MonitoringSortingLineObserver(o: MonitoringSortingLineObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MonitoringSortingLine with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await super.addObserver(o);
        await this.monitoringSortingLineObservers.add(o);
    }

    public async addObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringSortingLineObserver") >= 0)) || o === null)) {
            return <any>await this.addObserver$dtps_MonitoringSortingLineObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMachineObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else throw new Error('invalid overload');
    }

    public async removeObserver$dtps_MonitoringSortingLineObserver(o: MonitoringSortingLineObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MonitoringSortingLine with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.monitoringSortingLineObservers.removeElement(o);
    }

    public async removeObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringSortingLineObserver") >= 0)) || o === null)) {
            return <any>await this.removeObserver$dtps_MonitoringSortingLineObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMachineObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else throw new Error('invalid overload');
    }

    public async containsObserver$dtps_MonitoringSortingLineObserver(o: MonitoringSortingLineObserver): Promise<boolean> {
        return await this.monitoringSortingLineObservers.contains(o);
    }

    public async containsObserver(o?: any): Promise<boolean> {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringSortingLineObserver") >= 0)) || o === null)) {
            return <any>await this.containsObserver$dtps_MonitoringSortingLineObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMachineObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else throw new Error('invalid overload');
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>MonitoringSortingLine){
            const monitoringSortingLine: MonitoringSortingLine = <MonitoringSortingLine>o;
            return (this.getGemId() === monitoringSortingLine.getGemId()) && (this._temperature === monitoringSortingLine.getTemperature()) && (this._rpm === monitoringSortingLine.getRpm()) && (this._co2PerEvent === monitoringSortingLine.getCo2PerEvent()) && (this._electricityKwhPerEvent === monitoringSortingLine.getElectricityKwhPerEvent()) && (this._registrationIndex === monitoringSortingLine.getRegistrationIndex()) && (this._lineIndex === monitoringSortingLine.getLineIndex()) && /* equals */JavaUtilUtils.equalsSync(this._name, monitoringSortingLine._name) && /* equals */JavaUtilUtils.equalsSync(this._displayName, monitoringSortingLine._displayName) && /* equals */JavaUtilUtils.equalsSync(this._mqttTopic, monitoringSortingLine._mqttTopic) && /* equals */JavaUtilUtils.equalsSync(this._state, monitoringSortingLine._state) && /* equals */JavaUtilUtils.equalsSync(this._lastMaintenance, monitoringSortingLine._lastMaintenance) && /* equals */JavaUtilUtils.equalsSync(this._maintenanceDue, monitoringSortingLine._maintenanceDue) && this._conveyorRunning === monitoringSortingLine.isConveyorRunning() && this._compressorRunning === monitoringSortingLine.isCompressorRunning() && this._actRedEjector === monitoringSortingLine.isActRedEjector() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetConveyorRunning(<MonitoringSortingLine><unknown>this, oldValue, _conveyorRunning, scope)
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

    public isCompressorRunning(): boolean {
        return this._compressorRunning;
    }

    public async setCompressorRunning$java_lang_Boolean(_compressorRunning: boolean) {
        await this.setCompressorRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_compressorRunning, NotificationScope.ALL);
    }

    public async setCompressorRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_compressorRunning: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._compressorRunning;
        this._compressorRunning = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_compressorRunning));
        this.setCompressorRunningPresent(true);
        this.checkCompressorRunning();
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCompressorRunning(<MonitoringSortingLine><unknown>this, oldValue, _compressorRunning, scope)
        })(oldValue));
    }

    public async setCompressorRunning(_compressorRunning?: any, scope?: any) {
        if (((typeof _compressorRunning === 'boolean') || _compressorRunning === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCompressorRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_compressorRunning, scope);
        } else if (((typeof _compressorRunning === 'boolean') || _compressorRunning === null) && scope === undefined) {
            return <any>await this.setCompressorRunning$java_lang_Boolean(_compressorRunning);
        } else throw new Error('invalid overload');
    }

    public setCompressorRunningPresent(val: boolean) {
    }

    public isActRedEjector(): boolean {
        return this._actRedEjector;
    }

    public async setActRedEjector$java_lang_Boolean(_actRedEjector: boolean) {
        await this.setActRedEjector$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actRedEjector, NotificationScope.ALL);
    }

    public async setActRedEjector$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actRedEjector: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actRedEjector;
        this._actRedEjector = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actRedEjector));
        this.setActRedEjectorPresent(true);
        this.checkActRedEjector();
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActRedEjector(<MonitoringSortingLine><unknown>this, oldValue, _actRedEjector, scope)
        })(oldValue));
    }

    public async setActRedEjector(_actRedEjector?: any, scope?: any) {
        if (((typeof _actRedEjector === 'boolean') || _actRedEjector === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActRedEjector$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actRedEjector, scope);
        } else if (((typeof _actRedEjector === 'boolean') || _actRedEjector === null) && scope === undefined) {
            return <any>await this.setActRedEjector$java_lang_Boolean(_actRedEjector);
        } else throw new Error('invalid overload');
    }

    public setActRedEjectorPresent(val: boolean) {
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetName(<MonitoringSortingLine><unknown>this, oldValue, _name, scope)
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetDisplayName(<MonitoringSortingLine><unknown>this, oldValue, _displayName, scope)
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMqttTopic(<MonitoringSortingLine><unknown>this, oldValue, _mqttTopic, scope)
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetState(<MonitoringSortingLine><unknown>this, oldValue, _state, scope)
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTemperature(<MonitoringSortingLine><unknown>this, oldValue, _temperature, scope)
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRpm(<MonitoringSortingLine><unknown>this, oldValue, _rpm, scope)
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCo2PerEvent(<MonitoringSortingLine><unknown>this, oldValue, _co2PerEvent, scope)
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetElectricityKwhPerEvent(<MonitoringSortingLine><unknown>this, oldValue, _electricityKwhPerEvent, scope)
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetLastMaintenance(<MonitoringSortingLine><unknown>this, oldValue, _lastMaintenance, scope)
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMaintenanceDue(<MonitoringSortingLine><unknown>this, oldValue, _maintenanceDue, scope)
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRegistrationIndex(<MonitoringSortingLine><unknown>this, oldValue, _registrationIndex, scope)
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
        this.monitoringSortingLineObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetLineIndex(<MonitoringSortingLine><unknown>this, oldValue, _lineIndex, scope)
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

    checkConveyorRunning(): boolean {
        let res: boolean = true;
        if (this._conveyorRunning == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportConveyorRunningInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkCompressorRunning(): boolean {
        let res: boolean = true;
        if (this._compressorRunning == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportCompressorRunningInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkActRedEjector(): boolean {
        let res: boolean = true;
        if (this._actRedEjector == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportActRedEjectorInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkName(): boolean {
        let res: boolean = true;
        if (this._name == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportNameInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkDisplayName(): boolean {
        let res: boolean = true;
        if (this._displayName == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportDisplayNameInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkMqttTopic(): boolean {
        let res: boolean = true;
        if (this._mqttTopic == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportMqttTopicInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkState(): boolean {
        let res: boolean = true;
        if (this._state == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportStateInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkTemperature(): boolean {
        let res: boolean = true;
        if (this._temperature == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportTemperatureInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkRpm(): boolean {
        let res: boolean = true;
        if (this._rpm == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportRpmInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkCo2PerEvent(): boolean {
        let res: boolean = true;
        if (this._co2PerEvent == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportCo2PerEventInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkElectricityKwhPerEvent(): boolean {
        let res: boolean = true;
        if (this._electricityKwhPerEvent == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportElectricityKwhPerEventInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkLastMaintenance(): boolean {
        let res: boolean = true;
        if (this._lastMaintenance == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportLastMaintenanceInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkMaintenanceDue(): boolean {
        let res: boolean = true;
        if (this._maintenanceDue == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportMaintenanceDueInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkRegistrationIndex(): boolean {
        let res: boolean = true;
        if (this._registrationIndex == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportRegistrationIndexInvalid(<MonitoringSortingLine><unknown>this);
        }
        return res;
    }

    checkLineIndex(): boolean {
        let res: boolean = true;
        if (this._lineIndex == null){
            res = false;
            MonitoringSortingLineErrorCollector.reportLineIndexInvalid(<MonitoringSortingLine><unknown>this);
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

    public getConveyorRunningValidationError(): (ValidationError | null) {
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

    public getActRedEjectorValidationError(): (ValidationError | null) {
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

    public getStateValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getElectricityKwhPerEventValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCompressorRunningValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "MonitoringSortingLine";
}
MonitoringSortingLine["__class"] = "dtps.MonitoringSortingLine";
MonitoringSortingLine["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MonitoringMachineObserver } from 'dtps/MonitoringMachineObserver';


import { MonitoringSortingLineErrorCollector } from 'dtps/MonitoringSortingLineErrorCollector';


import { MonitoringSortingLineObserver } from 'dtps/MonitoringSortingLineObserver';


import { MachineState } from 'dtps/MachineState';

