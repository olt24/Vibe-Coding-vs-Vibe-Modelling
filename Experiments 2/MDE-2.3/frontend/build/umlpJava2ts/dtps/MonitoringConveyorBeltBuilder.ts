/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';

export class MonitoringConveyorBeltBuilder extends MonitoringConveyorBelt {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: MonitoringConveyorBeltBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <MonitoringConveyorBeltBuilder><unknown>this;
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

    public forward(forward: boolean): MonitoringConveyorBeltBuilder {
        this._forward = forward;
        return this.realBuilder;
    }

    checkForwardPresent(): boolean {
        if (this._forward == null){
            MonitoringConveyorBeltErrorCollector.reportForwardInvalid(this);
        }
        return this._forward != null;
    }

    public conveyorRunning(conveyorRunning: boolean): MonitoringConveyorBeltBuilder {
        this._conveyorRunning = conveyorRunning;
        return this.realBuilder;
    }

    checkConveyorRunningPresent(): boolean {
        if (this._conveyorRunning == null){
            MonitoringConveyorBeltErrorCollector.reportConveyorRunningInvalid(this);
        }
        return this._conveyorRunning != null;
    }

    public name(name: string): MonitoringConveyorBeltBuilder {
        this._name = name;
        return this.realBuilder;
    }

    checkNamePresent(): boolean {
        if (this._name == null){
            MonitoringConveyorBeltErrorCollector.reportNameInvalid(this);
        }
        return this._name != null;
    }

    public displayName(displayName: string): MonitoringConveyorBeltBuilder {
        this._displayName = displayName;
        return this.realBuilder;
    }

    checkDisplayNamePresent(): boolean {
        if (this._displayName == null){
            MonitoringConveyorBeltErrorCollector.reportDisplayNameInvalid(this);
        }
        return this._displayName != null;
    }

    public mqttTopic(mqttTopic: string): MonitoringConveyorBeltBuilder {
        this._mqttTopic = mqttTopic;
        return this.realBuilder;
    }

    checkMqttTopicPresent(): boolean {
        if (this._mqttTopic == null){
            MonitoringConveyorBeltErrorCollector.reportMqttTopicInvalid(this);
        }
        return this._mqttTopic != null;
    }

    public state(state: MachineState): MonitoringConveyorBeltBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            MonitoringConveyorBeltErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public temperature(temperature: number): MonitoringConveyorBeltBuilder {
        this._temperature = temperature;
        return this.realBuilder;
    }

    checkTemperaturePresent(): boolean {
        if (this._temperature == null){
            MonitoringConveyorBeltErrorCollector.reportTemperatureInvalid(this);
        }
        return this._temperature != null;
    }

    public rpm(rpm: number): MonitoringConveyorBeltBuilder {
        this._rpm = rpm;
        return this.realBuilder;
    }

    checkRpmPresent(): boolean {
        if (this._rpm == null){
            MonitoringConveyorBeltErrorCollector.reportRpmInvalid(this);
        }
        return this._rpm != null;
    }

    public co2PerEvent(co2PerEvent: number): MonitoringConveyorBeltBuilder {
        this._co2PerEvent = co2PerEvent;
        return this.realBuilder;
    }

    checkCo2PerEventPresent(): boolean {
        if (this._co2PerEvent == null){
            MonitoringConveyorBeltErrorCollector.reportCo2PerEventInvalid(this);
        }
        return this._co2PerEvent != null;
    }

    public electricityKwhPerEvent(electricityKwhPerEvent: number): MonitoringConveyorBeltBuilder {
        this._electricityKwhPerEvent = electricityKwhPerEvent;
        return this.realBuilder;
    }

    checkElectricityKwhPerEventPresent(): boolean {
        if (this._electricityKwhPerEvent == null){
            MonitoringConveyorBeltErrorCollector.reportElectricityKwhPerEventInvalid(this);
        }
        return this._electricityKwhPerEvent != null;
    }

    public lastMaintenance(lastMaintenance: string): MonitoringConveyorBeltBuilder {
        this._lastMaintenance = lastMaintenance;
        return this.realBuilder;
    }

    checkLastMaintenancePresent(): boolean {
        if (this._lastMaintenance == null){
            MonitoringConveyorBeltErrorCollector.reportLastMaintenanceInvalid(this);
        }
        return this._lastMaintenance != null;
    }

    public maintenanceDue(maintenanceDue: string): MonitoringConveyorBeltBuilder {
        this._maintenanceDue = maintenanceDue;
        return this.realBuilder;
    }

    checkMaintenanceDuePresent(): boolean {
        if (this._maintenanceDue == null){
            MonitoringConveyorBeltErrorCollector.reportMaintenanceDueInvalid(this);
        }
        return this._maintenanceDue != null;
    }

    public registrationIndex(registrationIndex: number): MonitoringConveyorBeltBuilder {
        this._registrationIndex = registrationIndex;
        return this.realBuilder;
    }

    checkRegistrationIndexPresent(): boolean {
        if (this._registrationIndex == null){
            MonitoringConveyorBeltErrorCollector.reportRegistrationIndexInvalid(this);
        }
        return this._registrationIndex != null;
    }

    public lineIndex(lineIndex: number): MonitoringConveyorBeltBuilder {
        this._lineIndex = lineIndex;
        return this.realBuilder;
    }

    checkLineIndexPresent(): boolean {
        if (this._lineIndex == null){
            MonitoringConveyorBeltErrorCollector.reportLineIndexInvalid(this);
        }
        return this._lineIndex != null;
    }

    public async build(): Promise<(MonitoringConveyorBelt | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addMonitoringConveyorBelt(this);
            }
            this.monitoringConveyorBeltObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkForwardPresent() && this.checkForward()), (this.checkConveyorRunningPresent() && this.checkConveyorRunning())), (this.checkNamePresent() && this.checkName())), (this.checkDisplayNamePresent() && this.checkDisplayName())), (this.checkMqttTopicPresent() && this.checkMqttTopic())), (this.checkStatePresent() && this.checkState())), (this.checkTemperaturePresent() && this.checkTemperature())), (this.checkRpmPresent() && this.checkRpm())), (this.checkCo2PerEventPresent() && this.checkCo2PerEvent())), (this.checkElectricityKwhPerEventPresent() && this.checkElectricityKwhPerEvent())), (this.checkLastMaintenancePresent() && this.checkLastMaintenance())), (this.checkMaintenanceDuePresent() && this.checkMaintenanceDue())), (this.checkRegistrationIndexPresent() && this.checkRegistrationIndex())), (this.checkLineIndexPresent() && this.checkLineIndex()));
    }
    public  __className: string = "MonitoringConveyorBelt";
}
MonitoringConveyorBeltBuilder["__class"] = "dtps.MonitoringConveyorBeltBuilder";
MonitoringConveyorBeltBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { MonitoringConveyorBeltErrorCollector } from 'dtps/MonitoringConveyorBeltErrorCollector';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

