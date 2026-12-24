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

export class MonitoringMultiProcessing extends MonitoringMachine implements GemIdentifiable, GemBuildable {
    monitoringMultiProcessingObservers: IUMLPList<MonitoringMultiProcessingObserver>;

    _conveyorRunning: boolean;

    _actOvenInward: boolean;

    _sensOven: boolean;

    _ovenLight: boolean;

    _actGripperToOven: boolean;

    _sensTurntablePosVacuum: boolean;

    _actRotClockwise: boolean;

    _sensTurntablePosSaw: boolean;

    _actSaw: boolean;

    _conveyorForward: boolean;

    _compressor: boolean;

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
        this.monitoringMultiProcessingObservers = <any>(new UMLPArrayList());
        this._conveyorRunning = false;
        this._actOvenInward = false;
        this._sensOven = false;
        this._ovenLight = false;
        this._actGripperToOven = false;
        this._sensTurntablePosVacuum = false;
        this._actRotClockwise = false;
        this._sensTurntablePosSaw = false;
        this._actSaw = false;
        this._conveyorForward = false;
        this._compressor = false;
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

    public async addObserver$dtps_MonitoringMultiProcessingObserver(o: MonitoringMultiProcessingObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MonitoringMultiProcessing with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await super.addObserver(o);
        await this.monitoringMultiProcessingObservers.add(o);
    }

    public async addObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMultiProcessingObserver") >= 0)) || o === null)) {
            return <any>await this.addObserver$dtps_MonitoringMultiProcessingObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMachineObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else throw new Error('invalid overload');
    }

    public async removeObserver$dtps_MonitoringMultiProcessingObserver(o: MonitoringMultiProcessingObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MonitoringMultiProcessing with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.monitoringMultiProcessingObservers.removeElement(o);
    }

    public async removeObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMultiProcessingObserver") >= 0)) || o === null)) {
            return <any>await this.removeObserver$dtps_MonitoringMultiProcessingObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMachineObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else throw new Error('invalid overload');
    }

    public async containsObserver$dtps_MonitoringMultiProcessingObserver(o: MonitoringMultiProcessingObserver): Promise<boolean> {
        return await this.monitoringMultiProcessingObservers.contains(o);
    }

    public async containsObserver(o?: any): Promise<boolean> {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMultiProcessingObserver") >= 0)) || o === null)) {
            return <any>await this.containsObserver$dtps_MonitoringMultiProcessingObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.MonitoringMachineObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else throw new Error('invalid overload');
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>MonitoringMultiProcessing){
            const monitoringMultiProcessing: MonitoringMultiProcessing = <MonitoringMultiProcessing>o;
            return (this.getGemId() === monitoringMultiProcessing.getGemId()) && (this._temperature === monitoringMultiProcessing.getTemperature()) && (this._rpm === monitoringMultiProcessing.getRpm()) && (this._co2PerEvent === monitoringMultiProcessing.getCo2PerEvent()) && (this._electricityKwhPerEvent === monitoringMultiProcessing.getElectricityKwhPerEvent()) && (this._registrationIndex === monitoringMultiProcessing.getRegistrationIndex()) && (this._lineIndex === monitoringMultiProcessing.getLineIndex()) && /* equals */JavaUtilUtils.equalsSync(this._name, monitoringMultiProcessing._name) && /* equals */JavaUtilUtils.equalsSync(this._displayName, monitoringMultiProcessing._displayName) && /* equals */JavaUtilUtils.equalsSync(this._mqttTopic, monitoringMultiProcessing._mqttTopic) && /* equals */JavaUtilUtils.equalsSync(this._state, monitoringMultiProcessing._state) && /* equals */JavaUtilUtils.equalsSync(this._lastMaintenance, monitoringMultiProcessing._lastMaintenance) && /* equals */JavaUtilUtils.equalsSync(this._maintenanceDue, monitoringMultiProcessing._maintenanceDue) && this._conveyorRunning === monitoringMultiProcessing.isConveyorRunning() && this._actOvenInward === monitoringMultiProcessing.isActOvenInward() && this._sensOven === monitoringMultiProcessing.isSensOven() && this._ovenLight === monitoringMultiProcessing.isOvenLight() && this._actGripperToOven === monitoringMultiProcessing.isActGripperToOven() && this._sensTurntablePosVacuum === monitoringMultiProcessing.isSensTurntablePosVacuum() && this._actRotClockwise === monitoringMultiProcessing.isActRotClockwise() && this._sensTurntablePosSaw === monitoringMultiProcessing.isSensTurntablePosSaw() && this._actSaw === monitoringMultiProcessing.isActSaw() && this._conveyorForward === monitoringMultiProcessing.isConveyorForward() && this._compressor === monitoringMultiProcessing.isCompressor() && true;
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetConveyorRunning(<MonitoringMultiProcessing><unknown>this, oldValue, _conveyorRunning, scope)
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

    public isActOvenInward(): boolean {
        return this._actOvenInward;
    }

    public async setActOvenInward$java_lang_Boolean(_actOvenInward: boolean) {
        await this.setActOvenInward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actOvenInward, NotificationScope.ALL);
    }

    public async setActOvenInward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actOvenInward: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actOvenInward;
        this._actOvenInward = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actOvenInward));
        this.setActOvenInwardPresent(true);
        this.checkActOvenInward();
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActOvenInward(<MonitoringMultiProcessing><unknown>this, oldValue, _actOvenInward, scope)
        })(oldValue));
    }

    public async setActOvenInward(_actOvenInward?: any, scope?: any) {
        if (((typeof _actOvenInward === 'boolean') || _actOvenInward === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActOvenInward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actOvenInward, scope);
        } else if (((typeof _actOvenInward === 'boolean') || _actOvenInward === null) && scope === undefined) {
            return <any>await this.setActOvenInward$java_lang_Boolean(_actOvenInward);
        } else throw new Error('invalid overload');
    }

    public setActOvenInwardPresent(val: boolean) {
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSensOven(<MonitoringMultiProcessing><unknown>this, oldValue, _sensOven, scope)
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetOvenLight(<MonitoringMultiProcessing><unknown>this, oldValue, _ovenLight, scope)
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

    public isActGripperToOven(): boolean {
        return this._actGripperToOven;
    }

    public async setActGripperToOven$java_lang_Boolean(_actGripperToOven: boolean) {
        await this.setActGripperToOven$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actGripperToOven, NotificationScope.ALL);
    }

    public async setActGripperToOven$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actGripperToOven: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actGripperToOven;
        this._actGripperToOven = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actGripperToOven));
        this.setActGripperToOvenPresent(true);
        this.checkActGripperToOven();
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActGripperToOven(<MonitoringMultiProcessing><unknown>this, oldValue, _actGripperToOven, scope)
        })(oldValue));
    }

    public async setActGripperToOven(_actGripperToOven?: any, scope?: any) {
        if (((typeof _actGripperToOven === 'boolean') || _actGripperToOven === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActGripperToOven$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actGripperToOven, scope);
        } else if (((typeof _actGripperToOven === 'boolean') || _actGripperToOven === null) && scope === undefined) {
            return <any>await this.setActGripperToOven$java_lang_Boolean(_actGripperToOven);
        } else throw new Error('invalid overload');
    }

    public setActGripperToOvenPresent(val: boolean) {
    }

    public isSensTurntablePosVacuum(): boolean {
        return this._sensTurntablePosVacuum;
    }

    public async setSensTurntablePosVacuum$java_lang_Boolean(_sensTurntablePosVacuum: boolean) {
        await this.setSensTurntablePosVacuum$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_sensTurntablePosVacuum, NotificationScope.ALL);
    }

    public async setSensTurntablePosVacuum$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_sensTurntablePosVacuum: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._sensTurntablePosVacuum;
        this._sensTurntablePosVacuum = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_sensTurntablePosVacuum));
        this.setSensTurntablePosVacuumPresent(true);
        this.checkSensTurntablePosVacuum();
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSensTurntablePosVacuum(<MonitoringMultiProcessing><unknown>this, oldValue, _sensTurntablePosVacuum, scope)
        })(oldValue));
    }

    public async setSensTurntablePosVacuum(_sensTurntablePosVacuum?: any, scope?: any) {
        if (((typeof _sensTurntablePosVacuum === 'boolean') || _sensTurntablePosVacuum === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setSensTurntablePosVacuum$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_sensTurntablePosVacuum, scope);
        } else if (((typeof _sensTurntablePosVacuum === 'boolean') || _sensTurntablePosVacuum === null) && scope === undefined) {
            return <any>await this.setSensTurntablePosVacuum$java_lang_Boolean(_sensTurntablePosVacuum);
        } else throw new Error('invalid overload');
    }

    public setSensTurntablePosVacuumPresent(val: boolean) {
    }

    public isActRotClockwise(): boolean {
        return this._actRotClockwise;
    }

    public async setActRotClockwise$java_lang_Boolean(_actRotClockwise: boolean) {
        await this.setActRotClockwise$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actRotClockwise, NotificationScope.ALL);
    }

    public async setActRotClockwise$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actRotClockwise: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actRotClockwise;
        this._actRotClockwise = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actRotClockwise));
        this.setActRotClockwisePresent(true);
        this.checkActRotClockwise();
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActRotClockwise(<MonitoringMultiProcessing><unknown>this, oldValue, _actRotClockwise, scope)
        })(oldValue));
    }

    public async setActRotClockwise(_actRotClockwise?: any, scope?: any) {
        if (((typeof _actRotClockwise === 'boolean') || _actRotClockwise === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActRotClockwise$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actRotClockwise, scope);
        } else if (((typeof _actRotClockwise === 'boolean') || _actRotClockwise === null) && scope === undefined) {
            return <any>await this.setActRotClockwise$java_lang_Boolean(_actRotClockwise);
        } else throw new Error('invalid overload');
    }

    public setActRotClockwisePresent(val: boolean) {
    }

    public isSensTurntablePosSaw(): boolean {
        return this._sensTurntablePosSaw;
    }

    public async setSensTurntablePosSaw$java_lang_Boolean(_sensTurntablePosSaw: boolean) {
        await this.setSensTurntablePosSaw$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_sensTurntablePosSaw, NotificationScope.ALL);
    }

    public async setSensTurntablePosSaw$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_sensTurntablePosSaw: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._sensTurntablePosSaw;
        this._sensTurntablePosSaw = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_sensTurntablePosSaw));
        this.setSensTurntablePosSawPresent(true);
        this.checkSensTurntablePosSaw();
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSensTurntablePosSaw(<MonitoringMultiProcessing><unknown>this, oldValue, _sensTurntablePosSaw, scope)
        })(oldValue));
    }

    public async setSensTurntablePosSaw(_sensTurntablePosSaw?: any, scope?: any) {
        if (((typeof _sensTurntablePosSaw === 'boolean') || _sensTurntablePosSaw === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setSensTurntablePosSaw$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_sensTurntablePosSaw, scope);
        } else if (((typeof _sensTurntablePosSaw === 'boolean') || _sensTurntablePosSaw === null) && scope === undefined) {
            return <any>await this.setSensTurntablePosSaw$java_lang_Boolean(_sensTurntablePosSaw);
        } else throw new Error('invalid overload');
    }

    public setSensTurntablePosSawPresent(val: boolean) {
    }

    public isActSaw(): boolean {
        return this._actSaw;
    }

    public async setActSaw$java_lang_Boolean(_actSaw: boolean) {
        await this.setActSaw$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actSaw, NotificationScope.ALL);
    }

    public async setActSaw$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actSaw: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._actSaw;
        this._actSaw = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actSaw));
        this.setActSawPresent(true);
        this.checkActSaw();
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActSaw(<MonitoringMultiProcessing><unknown>this, oldValue, _actSaw, scope)
        })(oldValue));
    }

    public async setActSaw(_actSaw?: any, scope?: any) {
        if (((typeof _actSaw === 'boolean') || _actSaw === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActSaw$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_actSaw, scope);
        } else if (((typeof _actSaw === 'boolean') || _actSaw === null) && scope === undefined) {
            return <any>await this.setActSaw$java_lang_Boolean(_actSaw);
        } else throw new Error('invalid overload');
    }

    public setActSawPresent(val: boolean) {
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetConveyorForward(<MonitoringMultiProcessing><unknown>this, oldValue, _conveyorForward, scope)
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

    public isCompressor(): boolean {
        return this._compressor;
    }

    public async setCompressor$java_lang_Boolean(_compressor: boolean) {
        await this.setCompressor$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_compressor, NotificationScope.ALL);
    }

    public async setCompressor$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_compressor: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._compressor;
        this._compressor = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_compressor));
        this.setCompressorPresent(true);
        this.checkCompressor();
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCompressor(<MonitoringMultiProcessing><unknown>this, oldValue, _compressor, scope)
        })(oldValue));
    }

    public async setCompressor(_compressor?: any, scope?: any) {
        if (((typeof _compressor === 'boolean') || _compressor === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCompressor$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_compressor, scope);
        } else if (((typeof _compressor === 'boolean') || _compressor === null) && scope === undefined) {
            return <any>await this.setCompressor$java_lang_Boolean(_compressor);
        } else throw new Error('invalid overload');
    }

    public setCompressorPresent(val: boolean) {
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetName(<MonitoringMultiProcessing><unknown>this, oldValue, _name, scope)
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetDisplayName(<MonitoringMultiProcessing><unknown>this, oldValue, _displayName, scope)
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMqttTopic(<MonitoringMultiProcessing><unknown>this, oldValue, _mqttTopic, scope)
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetState(<MonitoringMultiProcessing><unknown>this, oldValue, _state, scope)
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTemperature(<MonitoringMultiProcessing><unknown>this, oldValue, _temperature, scope)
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRpm(<MonitoringMultiProcessing><unknown>this, oldValue, _rpm, scope)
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCo2PerEvent(<MonitoringMultiProcessing><unknown>this, oldValue, _co2PerEvent, scope)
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetElectricityKwhPerEvent(<MonitoringMultiProcessing><unknown>this, oldValue, _electricityKwhPerEvent, scope)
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetLastMaintenance(<MonitoringMultiProcessing><unknown>this, oldValue, _lastMaintenance, scope)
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMaintenanceDue(<MonitoringMultiProcessing><unknown>this, oldValue, _maintenanceDue, scope)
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRegistrationIndex(<MonitoringMultiProcessing><unknown>this, oldValue, _registrationIndex, scope)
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
        this.monitoringMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetLineIndex(<MonitoringMultiProcessing><unknown>this, oldValue, _lineIndex, scope)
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
            MonitoringMultiProcessingErrorCollector.reportConveyorRunningInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkActOvenInward(): boolean {
        let res: boolean = true;
        if (this._actOvenInward == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportActOvenInwardInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkSensOven(): boolean {
        let res: boolean = true;
        if (this._sensOven == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportSensOvenInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkOvenLight(): boolean {
        let res: boolean = true;
        if (this._ovenLight == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportOvenLightInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkActGripperToOven(): boolean {
        let res: boolean = true;
        if (this._actGripperToOven == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportActGripperToOvenInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkSensTurntablePosVacuum(): boolean {
        let res: boolean = true;
        if (this._sensTurntablePosVacuum == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportSensTurntablePosVacuumInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkActRotClockwise(): boolean {
        let res: boolean = true;
        if (this._actRotClockwise == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportActRotClockwiseInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkSensTurntablePosSaw(): boolean {
        let res: boolean = true;
        if (this._sensTurntablePosSaw == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportSensTurntablePosSawInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkActSaw(): boolean {
        let res: boolean = true;
        if (this._actSaw == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportActSawInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkConveyorForward(): boolean {
        let res: boolean = true;
        if (this._conveyorForward == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportConveyorForwardInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkCompressor(): boolean {
        let res: boolean = true;
        if (this._compressor == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportCompressorInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkName(): boolean {
        let res: boolean = true;
        if (this._name == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportNameInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkDisplayName(): boolean {
        let res: boolean = true;
        if (this._displayName == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportDisplayNameInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkMqttTopic(): boolean {
        let res: boolean = true;
        if (this._mqttTopic == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportMqttTopicInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkState(): boolean {
        let res: boolean = true;
        if (this._state == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportStateInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkTemperature(): boolean {
        let res: boolean = true;
        if (this._temperature == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportTemperatureInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkRpm(): boolean {
        let res: boolean = true;
        if (this._rpm == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportRpmInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkCo2PerEvent(): boolean {
        let res: boolean = true;
        if (this._co2PerEvent == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportCo2PerEventInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkElectricityKwhPerEvent(): boolean {
        let res: boolean = true;
        if (this._electricityKwhPerEvent == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportElectricityKwhPerEventInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkLastMaintenance(): boolean {
        let res: boolean = true;
        if (this._lastMaintenance == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportLastMaintenanceInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkMaintenanceDue(): boolean {
        let res: boolean = true;
        if (this._maintenanceDue == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportMaintenanceDueInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkRegistrationIndex(): boolean {
        let res: boolean = true;
        if (this._registrationIndex == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportRegistrationIndexInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    checkLineIndex(): boolean {
        let res: boolean = true;
        if (this._lineIndex == null){
            res = false;
            MonitoringMultiProcessingErrorCollector.reportLineIndexInvalid(<MonitoringMultiProcessing><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getActGripperToOvenValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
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

    public getOvenLightValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getLineIndexValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActRotClockwiseValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getConveyorForwardValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActOvenInwardValidationError(): (ValidationError | null) {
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

    public getSensOvenValidationError(): (ValidationError | null) {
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

    public getSensTurntablePosSawValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActSawValidationError(): (ValidationError | null) {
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

    public getSensTurntablePosVacuumValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCompressorValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "MonitoringMultiProcessing";
}
MonitoringMultiProcessing["__class"] = "dtps.MonitoringMultiProcessing";
MonitoringMultiProcessing["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MonitoringMachineObserver } from 'dtps/MonitoringMachineObserver';


import { MonitoringMultiProcessingErrorCollector } from 'dtps/MonitoringMultiProcessingErrorCollector';


import { MonitoringMultiProcessingObserver } from 'dtps/MonitoringMultiProcessingObserver';


import { MachineState } from 'dtps/MachineState';

