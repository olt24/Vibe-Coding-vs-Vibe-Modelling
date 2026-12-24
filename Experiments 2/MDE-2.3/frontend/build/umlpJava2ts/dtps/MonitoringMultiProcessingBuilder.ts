/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';

export class MonitoringMultiProcessingBuilder extends MonitoringMultiProcessing {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: MonitoringMultiProcessingBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <MonitoringMultiProcessingBuilder><unknown>this;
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

    public conveyorRunning(conveyorRunning: boolean): MonitoringMultiProcessingBuilder {
        this._conveyorRunning = conveyorRunning;
        return this.realBuilder;
    }

    checkConveyorRunningPresent(): boolean {
        if (this._conveyorRunning == null){
            MonitoringMultiProcessingErrorCollector.reportConveyorRunningInvalid(this);
        }
        return this._conveyorRunning != null;
    }

    public actOvenInward(actOvenInward: boolean): MonitoringMultiProcessingBuilder {
        this._actOvenInward = actOvenInward;
        return this.realBuilder;
    }

    checkActOvenInwardPresent(): boolean {
        if (this._actOvenInward == null){
            MonitoringMultiProcessingErrorCollector.reportActOvenInwardInvalid(this);
        }
        return this._actOvenInward != null;
    }

    public sensOven(sensOven: boolean): MonitoringMultiProcessingBuilder {
        this._sensOven = sensOven;
        return this.realBuilder;
    }

    checkSensOvenPresent(): boolean {
        if (this._sensOven == null){
            MonitoringMultiProcessingErrorCollector.reportSensOvenInvalid(this);
        }
        return this._sensOven != null;
    }

    public ovenLight(ovenLight: boolean): MonitoringMultiProcessingBuilder {
        this._ovenLight = ovenLight;
        return this.realBuilder;
    }

    checkOvenLightPresent(): boolean {
        if (this._ovenLight == null){
            MonitoringMultiProcessingErrorCollector.reportOvenLightInvalid(this);
        }
        return this._ovenLight != null;
    }

    public actGripperToOven(actGripperToOven: boolean): MonitoringMultiProcessingBuilder {
        this._actGripperToOven = actGripperToOven;
        return this.realBuilder;
    }

    checkActGripperToOvenPresent(): boolean {
        if (this._actGripperToOven == null){
            MonitoringMultiProcessingErrorCollector.reportActGripperToOvenInvalid(this);
        }
        return this._actGripperToOven != null;
    }

    public sensTurntablePosVacuum(sensTurntablePosVacuum: boolean): MonitoringMultiProcessingBuilder {
        this._sensTurntablePosVacuum = sensTurntablePosVacuum;
        return this.realBuilder;
    }

    checkSensTurntablePosVacuumPresent(): boolean {
        if (this._sensTurntablePosVacuum == null){
            MonitoringMultiProcessingErrorCollector.reportSensTurntablePosVacuumInvalid(this);
        }
        return this._sensTurntablePosVacuum != null;
    }

    public actRotClockwise(actRotClockwise: boolean): MonitoringMultiProcessingBuilder {
        this._actRotClockwise = actRotClockwise;
        return this.realBuilder;
    }

    checkActRotClockwisePresent(): boolean {
        if (this._actRotClockwise == null){
            MonitoringMultiProcessingErrorCollector.reportActRotClockwiseInvalid(this);
        }
        return this._actRotClockwise != null;
    }

    public sensTurntablePosSaw(sensTurntablePosSaw: boolean): MonitoringMultiProcessingBuilder {
        this._sensTurntablePosSaw = sensTurntablePosSaw;
        return this.realBuilder;
    }

    checkSensTurntablePosSawPresent(): boolean {
        if (this._sensTurntablePosSaw == null){
            MonitoringMultiProcessingErrorCollector.reportSensTurntablePosSawInvalid(this);
        }
        return this._sensTurntablePosSaw != null;
    }

    public actSaw(actSaw: boolean): MonitoringMultiProcessingBuilder {
        this._actSaw = actSaw;
        return this.realBuilder;
    }

    checkActSawPresent(): boolean {
        if (this._actSaw == null){
            MonitoringMultiProcessingErrorCollector.reportActSawInvalid(this);
        }
        return this._actSaw != null;
    }

    public conveyorForward(conveyorForward: boolean): MonitoringMultiProcessingBuilder {
        this._conveyorForward = conveyorForward;
        return this.realBuilder;
    }

    checkConveyorForwardPresent(): boolean {
        if (this._conveyorForward == null){
            MonitoringMultiProcessingErrorCollector.reportConveyorForwardInvalid(this);
        }
        return this._conveyorForward != null;
    }

    public compressor(compressor: boolean): MonitoringMultiProcessingBuilder {
        this._compressor = compressor;
        return this.realBuilder;
    }

    checkCompressorPresent(): boolean {
        if (this._compressor == null){
            MonitoringMultiProcessingErrorCollector.reportCompressorInvalid(this);
        }
        return this._compressor != null;
    }

    public name(name: string): MonitoringMultiProcessingBuilder {
        this._name = name;
        return this.realBuilder;
    }

    checkNamePresent(): boolean {
        if (this._name == null){
            MonitoringMultiProcessingErrorCollector.reportNameInvalid(this);
        }
        return this._name != null;
    }

    public displayName(displayName: string): MonitoringMultiProcessingBuilder {
        this._displayName = displayName;
        return this.realBuilder;
    }

    checkDisplayNamePresent(): boolean {
        if (this._displayName == null){
            MonitoringMultiProcessingErrorCollector.reportDisplayNameInvalid(this);
        }
        return this._displayName != null;
    }

    public mqttTopic(mqttTopic: string): MonitoringMultiProcessingBuilder {
        this._mqttTopic = mqttTopic;
        return this.realBuilder;
    }

    checkMqttTopicPresent(): boolean {
        if (this._mqttTopic == null){
            MonitoringMultiProcessingErrorCollector.reportMqttTopicInvalid(this);
        }
        return this._mqttTopic != null;
    }

    public state(state: MachineState): MonitoringMultiProcessingBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            MonitoringMultiProcessingErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public temperature(temperature: number): MonitoringMultiProcessingBuilder {
        this._temperature = temperature;
        return this.realBuilder;
    }

    checkTemperaturePresent(): boolean {
        if (this._temperature == null){
            MonitoringMultiProcessingErrorCollector.reportTemperatureInvalid(this);
        }
        return this._temperature != null;
    }

    public rpm(rpm: number): MonitoringMultiProcessingBuilder {
        this._rpm = rpm;
        return this.realBuilder;
    }

    checkRpmPresent(): boolean {
        if (this._rpm == null){
            MonitoringMultiProcessingErrorCollector.reportRpmInvalid(this);
        }
        return this._rpm != null;
    }

    public co2PerEvent(co2PerEvent: number): MonitoringMultiProcessingBuilder {
        this._co2PerEvent = co2PerEvent;
        return this.realBuilder;
    }

    checkCo2PerEventPresent(): boolean {
        if (this._co2PerEvent == null){
            MonitoringMultiProcessingErrorCollector.reportCo2PerEventInvalid(this);
        }
        return this._co2PerEvent != null;
    }

    public electricityKwhPerEvent(electricityKwhPerEvent: number): MonitoringMultiProcessingBuilder {
        this._electricityKwhPerEvent = electricityKwhPerEvent;
        return this.realBuilder;
    }

    checkElectricityKwhPerEventPresent(): boolean {
        if (this._electricityKwhPerEvent == null){
            MonitoringMultiProcessingErrorCollector.reportElectricityKwhPerEventInvalid(this);
        }
        return this._electricityKwhPerEvent != null;
    }

    public lastMaintenance(lastMaintenance: string): MonitoringMultiProcessingBuilder {
        this._lastMaintenance = lastMaintenance;
        return this.realBuilder;
    }

    checkLastMaintenancePresent(): boolean {
        if (this._lastMaintenance == null){
            MonitoringMultiProcessingErrorCollector.reportLastMaintenanceInvalid(this);
        }
        return this._lastMaintenance != null;
    }

    public maintenanceDue(maintenanceDue: string): MonitoringMultiProcessingBuilder {
        this._maintenanceDue = maintenanceDue;
        return this.realBuilder;
    }

    checkMaintenanceDuePresent(): boolean {
        if (this._maintenanceDue == null){
            MonitoringMultiProcessingErrorCollector.reportMaintenanceDueInvalid(this);
        }
        return this._maintenanceDue != null;
    }

    public registrationIndex(registrationIndex: number): MonitoringMultiProcessingBuilder {
        this._registrationIndex = registrationIndex;
        return this.realBuilder;
    }

    checkRegistrationIndexPresent(): boolean {
        if (this._registrationIndex == null){
            MonitoringMultiProcessingErrorCollector.reportRegistrationIndexInvalid(this);
        }
        return this._registrationIndex != null;
    }

    public lineIndex(lineIndex: number): MonitoringMultiProcessingBuilder {
        this._lineIndex = lineIndex;
        return this.realBuilder;
    }

    checkLineIndexPresent(): boolean {
        if (this._lineIndex == null){
            MonitoringMultiProcessingErrorCollector.reportLineIndexInvalid(this);
        }
        return this._lineIndex != null;
    }

    public async build(): Promise<(MonitoringMultiProcessing | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addMonitoringMultiProcessing(this);
            }
            this.monitoringMultiProcessingObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkConveyorRunningPresent() && this.checkConveyorRunning()), (this.checkActOvenInwardPresent() && this.checkActOvenInward())), (this.checkSensOvenPresent() && this.checkSensOven())), (this.checkOvenLightPresent() && this.checkOvenLight())), (this.checkActGripperToOvenPresent() && this.checkActGripperToOven())), (this.checkSensTurntablePosVacuumPresent() && this.checkSensTurntablePosVacuum())), (this.checkActRotClockwisePresent() && this.checkActRotClockwise())), (this.checkSensTurntablePosSawPresent() && this.checkSensTurntablePosSaw())), (this.checkActSawPresent() && this.checkActSaw())), (this.checkConveyorForwardPresent() && this.checkConveyorForward())), (this.checkCompressorPresent() && this.checkCompressor())), (this.checkNamePresent() && this.checkName())), (this.checkDisplayNamePresent() && this.checkDisplayName())), (this.checkMqttTopicPresent() && this.checkMqttTopic())), (this.checkStatePresent() && this.checkState())), (this.checkTemperaturePresent() && this.checkTemperature())), (this.checkRpmPresent() && this.checkRpm())), (this.checkCo2PerEventPresent() && this.checkCo2PerEvent())), (this.checkElectricityKwhPerEventPresent() && this.checkElectricityKwhPerEvent())), (this.checkLastMaintenancePresent() && this.checkLastMaintenance())), (this.checkMaintenanceDuePresent() && this.checkMaintenanceDue())), (this.checkRegistrationIndexPresent() && this.checkRegistrationIndex())), (this.checkLineIndexPresent() && this.checkLineIndex()));
    }
    public  __className: string = "MonitoringMultiProcessing";
}
MonitoringMultiProcessingBuilder["__class"] = "dtps.MonitoringMultiProcessingBuilder";
MonitoringMultiProcessingBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { MonitoringMultiProcessingErrorCollector } from 'dtps/MonitoringMultiProcessingErrorCollector';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

