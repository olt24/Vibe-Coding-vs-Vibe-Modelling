/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';

export class MonitoringSortingLineBuilder extends MonitoringSortingLine {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: MonitoringSortingLineBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <MonitoringSortingLineBuilder><unknown>this;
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

    public conveyorRunning(conveyorRunning: boolean): MonitoringSortingLineBuilder {
        this._conveyorRunning = conveyorRunning;
        return this.realBuilder;
    }

    checkConveyorRunningPresent(): boolean {
        if (this._conveyorRunning == null){
            MonitoringSortingLineErrorCollector.reportConveyorRunningInvalid(this);
        }
        return this._conveyorRunning != null;
    }

    public compressorRunning(compressorRunning: boolean): MonitoringSortingLineBuilder {
        this._compressorRunning = compressorRunning;
        return this.realBuilder;
    }

    checkCompressorRunningPresent(): boolean {
        if (this._compressorRunning == null){
            MonitoringSortingLineErrorCollector.reportCompressorRunningInvalid(this);
        }
        return this._compressorRunning != null;
    }

    public actRedEjector(actRedEjector: boolean): MonitoringSortingLineBuilder {
        this._actRedEjector = actRedEjector;
        return this.realBuilder;
    }

    checkActRedEjectorPresent(): boolean {
        if (this._actRedEjector == null){
            MonitoringSortingLineErrorCollector.reportActRedEjectorInvalid(this);
        }
        return this._actRedEjector != null;
    }

    public name(name: string): MonitoringSortingLineBuilder {
        this._name = name;
        return this.realBuilder;
    }

    checkNamePresent(): boolean {
        if (this._name == null){
            MonitoringSortingLineErrorCollector.reportNameInvalid(this);
        }
        return this._name != null;
    }

    public displayName(displayName: string): MonitoringSortingLineBuilder {
        this._displayName = displayName;
        return this.realBuilder;
    }

    checkDisplayNamePresent(): boolean {
        if (this._displayName == null){
            MonitoringSortingLineErrorCollector.reportDisplayNameInvalid(this);
        }
        return this._displayName != null;
    }

    public mqttTopic(mqttTopic: string): MonitoringSortingLineBuilder {
        this._mqttTopic = mqttTopic;
        return this.realBuilder;
    }

    checkMqttTopicPresent(): boolean {
        if (this._mqttTopic == null){
            MonitoringSortingLineErrorCollector.reportMqttTopicInvalid(this);
        }
        return this._mqttTopic != null;
    }

    public state(state: MachineState): MonitoringSortingLineBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            MonitoringSortingLineErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public temperature(temperature: number): MonitoringSortingLineBuilder {
        this._temperature = temperature;
        return this.realBuilder;
    }

    checkTemperaturePresent(): boolean {
        if (this._temperature == null){
            MonitoringSortingLineErrorCollector.reportTemperatureInvalid(this);
        }
        return this._temperature != null;
    }

    public rpm(rpm: number): MonitoringSortingLineBuilder {
        this._rpm = rpm;
        return this.realBuilder;
    }

    checkRpmPresent(): boolean {
        if (this._rpm == null){
            MonitoringSortingLineErrorCollector.reportRpmInvalid(this);
        }
        return this._rpm != null;
    }

    public co2PerEvent(co2PerEvent: number): MonitoringSortingLineBuilder {
        this._co2PerEvent = co2PerEvent;
        return this.realBuilder;
    }

    checkCo2PerEventPresent(): boolean {
        if (this._co2PerEvent == null){
            MonitoringSortingLineErrorCollector.reportCo2PerEventInvalid(this);
        }
        return this._co2PerEvent != null;
    }

    public electricityKwhPerEvent(electricityKwhPerEvent: number): MonitoringSortingLineBuilder {
        this._electricityKwhPerEvent = electricityKwhPerEvent;
        return this.realBuilder;
    }

    checkElectricityKwhPerEventPresent(): boolean {
        if (this._electricityKwhPerEvent == null){
            MonitoringSortingLineErrorCollector.reportElectricityKwhPerEventInvalid(this);
        }
        return this._electricityKwhPerEvent != null;
    }

    public lastMaintenance(lastMaintenance: string): MonitoringSortingLineBuilder {
        this._lastMaintenance = lastMaintenance;
        return this.realBuilder;
    }

    checkLastMaintenancePresent(): boolean {
        if (this._lastMaintenance == null){
            MonitoringSortingLineErrorCollector.reportLastMaintenanceInvalid(this);
        }
        return this._lastMaintenance != null;
    }

    public maintenanceDue(maintenanceDue: string): MonitoringSortingLineBuilder {
        this._maintenanceDue = maintenanceDue;
        return this.realBuilder;
    }

    checkMaintenanceDuePresent(): boolean {
        if (this._maintenanceDue == null){
            MonitoringSortingLineErrorCollector.reportMaintenanceDueInvalid(this);
        }
        return this._maintenanceDue != null;
    }

    public registrationIndex(registrationIndex: number): MonitoringSortingLineBuilder {
        this._registrationIndex = registrationIndex;
        return this.realBuilder;
    }

    checkRegistrationIndexPresent(): boolean {
        if (this._registrationIndex == null){
            MonitoringSortingLineErrorCollector.reportRegistrationIndexInvalid(this);
        }
        return this._registrationIndex != null;
    }

    public lineIndex(lineIndex: number): MonitoringSortingLineBuilder {
        this._lineIndex = lineIndex;
        return this.realBuilder;
    }

    checkLineIndexPresent(): boolean {
        if (this._lineIndex == null){
            MonitoringSortingLineErrorCollector.reportLineIndexInvalid(this);
        }
        return this._lineIndex != null;
    }

    public async build(): Promise<(MonitoringSortingLine | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addMonitoringSortingLine(this);
            }
            this.monitoringSortingLineObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkConveyorRunningPresent() && this.checkConveyorRunning()), (this.checkCompressorRunningPresent() && this.checkCompressorRunning())), (this.checkActRedEjectorPresent() && this.checkActRedEjector())), (this.checkNamePresent() && this.checkName())), (this.checkDisplayNamePresent() && this.checkDisplayName())), (this.checkMqttTopicPresent() && this.checkMqttTopic())), (this.checkStatePresent() && this.checkState())), (this.checkTemperaturePresent() && this.checkTemperature())), (this.checkRpmPresent() && this.checkRpm())), (this.checkCo2PerEventPresent() && this.checkCo2PerEvent())), (this.checkElectricityKwhPerEventPresent() && this.checkElectricityKwhPerEvent())), (this.checkLastMaintenancePresent() && this.checkLastMaintenance())), (this.checkMaintenanceDuePresent() && this.checkMaintenanceDue())), (this.checkRegistrationIndexPresent() && this.checkRegistrationIndex())), (this.checkLineIndexPresent() && this.checkLineIndex()));
    }
    public  __className: string = "MonitoringSortingLine";
}
MonitoringSortingLineBuilder["__class"] = "dtps.MonitoringSortingLineBuilder";
MonitoringSortingLineBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { MonitoringSortingLineErrorCollector } from 'dtps/MonitoringSortingLineErrorCollector';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

