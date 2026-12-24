/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { MonitoringHighBay } from 'dtps/MonitoringHighBay';

export class MonitoringHighBayBuilder extends MonitoringHighBay {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: MonitoringHighBayBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <MonitoringHighBayBuilder><unknown>this;
        this.gemId = gemId;
    }

    public isBuildFinished(): boolean {
        return this.buildFinished;
    }

    public setBuildFinished(buildFinished: boolean) {
        this.buildFinished = buildFinished;
    }

    public isINTERNAL_deser_mode(): boolean {
        return this.INTERNAL_deser_mode;
    }

    public setINTERNAL_deser_mode(INTERNAL_deser_mode: boolean) {
        this.INTERNAL_deser_mode = INTERNAL_deser_mode;
    }

    public actDown(actDown: boolean): MonitoringHighBayBuilder {
        this._actDown = actDown;
        return this.realBuilder;
    }

    checkActDownPresent(): boolean {
        if (this._actDown == null){
            MonitoringHighBayErrorCollector.reportActDownInvalid(this);
        }
        return this._actDown != null;
    }

    public actUp(actUp: boolean): MonitoringHighBayBuilder {
        this._actUp = actUp;
        return this.realBuilder;
    }

    checkActUpPresent(): boolean {
        if (this._actUp == null){
            MonitoringHighBayErrorCollector.reportActUpInvalid(this);
        }
        return this._actUp != null;
    }

    public actCantileverForward(actCantileverForward: boolean): MonitoringHighBayBuilder {
        this._actCantileverForward = actCantileverForward;
        return this.realBuilder;
    }

    checkActCantileverForwardPresent(): boolean {
        if (this._actCantileverForward == null){
            MonitoringHighBayErrorCollector.reportActCantileverForwardInvalid(this);
        }
        return this._actCantileverForward != null;
    }

    public actCantileverBackward(actCantileverBackward: boolean): MonitoringHighBayBuilder {
        this._actCantileverBackward = actCantileverBackward;
        return this.realBuilder;
    }

    checkActCantileverBackwardPresent(): boolean {
        if (this._actCantileverBackward == null){
            MonitoringHighBayErrorCollector.reportActCantileverBackwardInvalid(this);
        }
        return this._actCantileverBackward != null;
    }

    public name(name: string): MonitoringHighBayBuilder {
        this._name = name;
        return this.realBuilder;
    }

    checkNamePresent(): boolean {
        if (this._name == null){
            MonitoringHighBayErrorCollector.reportNameInvalid(this);
        }
        return this._name != null;
    }

    public displayName(displayName: string): MonitoringHighBayBuilder {
        this._displayName = displayName;
        return this.realBuilder;
    }

    checkDisplayNamePresent(): boolean {
        if (this._displayName == null){
            MonitoringHighBayErrorCollector.reportDisplayNameInvalid(this);
        }
        return this._displayName != null;
    }

    public mqttTopic(mqttTopic: string): MonitoringHighBayBuilder {
        this._mqttTopic = mqttTopic;
        return this.realBuilder;
    }

    checkMqttTopicPresent(): boolean {
        if (this._mqttTopic == null){
            MonitoringHighBayErrorCollector.reportMqttTopicInvalid(this);
        }
        return this._mqttTopic != null;
    }

    public state(state: MachineState): MonitoringHighBayBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            MonitoringHighBayErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public temperature(temperature: number): MonitoringHighBayBuilder {
        this._temperature = temperature;
        return this.realBuilder;
    }

    checkTemperaturePresent(): boolean {
        if (this._temperature == null){
            MonitoringHighBayErrorCollector.reportTemperatureInvalid(this);
        }
        return this._temperature != null;
    }

    public rpm(rpm: number): MonitoringHighBayBuilder {
        this._rpm = rpm;
        return this.realBuilder;
    }

    checkRpmPresent(): boolean {
        if (this._rpm == null){
            MonitoringHighBayErrorCollector.reportRpmInvalid(this);
        }
        return this._rpm != null;
    }

    public co2PerEvent(co2PerEvent: number): MonitoringHighBayBuilder {
        this._co2PerEvent = co2PerEvent;
        return this.realBuilder;
    }

    checkCo2PerEventPresent(): boolean {
        if (this._co2PerEvent == null){
            MonitoringHighBayErrorCollector.reportCo2PerEventInvalid(this);
        }
        return this._co2PerEvent != null;
    }

    public electricityKwhPerEvent(electricityKwhPerEvent: number): MonitoringHighBayBuilder {
        this._electricityKwhPerEvent = electricityKwhPerEvent;
        return this.realBuilder;
    }

    checkElectricityKwhPerEventPresent(): boolean {
        if (this._electricityKwhPerEvent == null){
            MonitoringHighBayErrorCollector.reportElectricityKwhPerEventInvalid(this);
        }
        return this._electricityKwhPerEvent != null;
    }

    public lastMaintenance(lastMaintenance: string): MonitoringHighBayBuilder {
        this._lastMaintenance = lastMaintenance;
        return this.realBuilder;
    }

    checkLastMaintenancePresent(): boolean {
        if (this._lastMaintenance == null){
            MonitoringHighBayErrorCollector.reportLastMaintenanceInvalid(this);
        }
        return this._lastMaintenance != null;
    }

    public maintenanceDue(maintenanceDue: string): MonitoringHighBayBuilder {
        this._maintenanceDue = maintenanceDue;
        return this.realBuilder;
    }

    checkMaintenanceDuePresent(): boolean {
        if (this._maintenanceDue == null){
            MonitoringHighBayErrorCollector.reportMaintenanceDueInvalid(this);
        }
        return this._maintenanceDue != null;
    }

    public registrationIndex(registrationIndex: number): MonitoringHighBayBuilder {
        this._registrationIndex = registrationIndex;
        return this.realBuilder;
    }

    checkRegistrationIndexPresent(): boolean {
        if (this._registrationIndex == null){
            MonitoringHighBayErrorCollector.reportRegistrationIndexInvalid(this);
        }
        return this._registrationIndex != null;
    }

    public lineIndex(lineIndex: number): MonitoringHighBayBuilder {
        this._lineIndex = lineIndex;
        return this.realBuilder;
    }

    checkLineIndexPresent(): boolean {
        if (this._lineIndex == null){
            MonitoringHighBayErrorCollector.reportLineIndexInvalid(this);
        }
        return this._lineIndex != null;
    }

    public async build(): Promise<(MonitoringHighBay | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addMonitoringHighBay(this);
            }
            this.monitoringHighBayObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkActDownPresent() && this.checkActDown()), (this.checkActUpPresent() && this.checkActUp())), (this.checkActCantileverForwardPresent() && this.checkActCantileverForward())), (this.checkActCantileverBackwardPresent() && this.checkActCantileverBackward())), (this.checkNamePresent() && this.checkName())), (this.checkDisplayNamePresent() && this.checkDisplayName())), (this.checkMqttTopicPresent() && this.checkMqttTopic())), (this.checkStatePresent() && this.checkState())), (this.checkTemperaturePresent() && this.checkTemperature())), (this.checkRpmPresent() && this.checkRpm())), (this.checkCo2PerEventPresent() && this.checkCo2PerEvent())), (this.checkElectricityKwhPerEventPresent() && this.checkElectricityKwhPerEvent())), (this.checkLastMaintenancePresent() && this.checkLastMaintenance())), (this.checkMaintenanceDuePresent() && this.checkMaintenanceDue())), (this.checkRegistrationIndexPresent() && this.checkRegistrationIndex())), (this.checkLineIndexPresent() && this.checkLineIndex()));
    }
    public  __className: string = "MonitoringHighBay";
}
MonitoringHighBayBuilder["__class"] = "dtps.MonitoringHighBayBuilder";
MonitoringHighBayBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { MonitoringHighBayErrorCollector } from 'dtps/MonitoringHighBayErrorCollector';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

