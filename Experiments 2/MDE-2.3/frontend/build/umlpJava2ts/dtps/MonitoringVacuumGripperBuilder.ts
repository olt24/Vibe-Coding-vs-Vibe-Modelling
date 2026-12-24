/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';

export class MonitoringVacuumGripperBuilder extends MonitoringVacuumGripper {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: MonitoringVacuumGripperBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <MonitoringVacuumGripperBuilder><unknown>this;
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

    public actVerticalUp(actVerticalUp: boolean): MonitoringVacuumGripperBuilder {
        this._actVerticalUp = actVerticalUp;
        return this.realBuilder;
    }

    checkActVerticalUpPresent(): boolean {
        if (this._actVerticalUp == null){
            MonitoringVacuumGripperErrorCollector.reportActVerticalUpInvalid(this);
        }
        return this._actVerticalUp != null;
    }

    public actVerticalDown(actVerticalDown: boolean): MonitoringVacuumGripperBuilder {
        this._actVerticalDown = actVerticalDown;
        return this.realBuilder;
    }

    checkActVerticalDownPresent(): boolean {
        if (this._actVerticalDown == null){
            MonitoringVacuumGripperErrorCollector.reportActVerticalDownInvalid(this);
        }
        return this._actVerticalDown != null;
    }

    public actRotRight(actRotRight: boolean): MonitoringVacuumGripperBuilder {
        this._actRotRight = actRotRight;
        return this.realBuilder;
    }

    checkActRotRightPresent(): boolean {
        if (this._actRotRight == null){
            MonitoringVacuumGripperErrorCollector.reportActRotRightInvalid(this);
        }
        return this._actRotRight != null;
    }

    public actRotLeft(actRotLeft: boolean): MonitoringVacuumGripperBuilder {
        this._actRotLeft = actRotLeft;
        return this.realBuilder;
    }

    checkActRotLeftPresent(): boolean {
        if (this._actRotLeft == null){
            MonitoringVacuumGripperErrorCollector.reportActRotLeftInvalid(this);
        }
        return this._actRotLeft != null;
    }

    public actArmOut(actArmOut: boolean): MonitoringVacuumGripperBuilder {
        this._actArmOut = actArmOut;
        return this.realBuilder;
    }

    checkActArmOutPresent(): boolean {
        if (this._actArmOut == null){
            MonitoringVacuumGripperErrorCollector.reportActArmOutInvalid(this);
        }
        return this._actArmOut != null;
    }

    public actArmIn(actArmIn: boolean): MonitoringVacuumGripperBuilder {
        this._actArmIn = actArmIn;
        return this.realBuilder;
    }

    checkActArmInPresent(): boolean {
        if (this._actArmIn == null){
            MonitoringVacuumGripperErrorCollector.reportActArmInInvalid(this);
        }
        return this._actArmIn != null;
    }

    public compressorOn(compressorOn: boolean): MonitoringVacuumGripperBuilder {
        this._compressorOn = compressorOn;
        return this.realBuilder;
    }

    checkCompressorOnPresent(): boolean {
        if (this._compressorOn == null){
            MonitoringVacuumGripperErrorCollector.reportCompressorOnInvalid(this);
        }
        return this._compressorOn != null;
    }

    public valve(valve: boolean): MonitoringVacuumGripperBuilder {
        this._valve = valve;
        return this.realBuilder;
    }

    checkValvePresent(): boolean {
        if (this._valve == null){
            MonitoringVacuumGripperErrorCollector.reportValveInvalid(this);
        }
        return this._valve != null;
    }

    public rotation(rotation: number): MonitoringVacuumGripperBuilder {
        this._rotation = rotation;
        return this.realBuilder;
    }

    checkRotationPresent(): boolean {
        if (this._rotation == null){
            MonitoringVacuumGripperErrorCollector.reportRotationInvalid(this);
        }
        return this._rotation != null;
    }

    public height(height: number): MonitoringVacuumGripperBuilder {
        this._height = height;
        return this.realBuilder;
    }

    checkHeightPresent(): boolean {
        if (this._height == null){
            MonitoringVacuumGripperErrorCollector.reportHeightInvalid(this);
        }
        return this._height != null;
    }

    public forward(forward: number): MonitoringVacuumGripperBuilder {
        this._forward = forward;
        return this.realBuilder;
    }

    checkForwardPresent(): boolean {
        if (this._forward == null){
            MonitoringVacuumGripperErrorCollector.reportForwardInvalid(this);
        }
        return this._forward != null;
    }

    public name(name: string): MonitoringVacuumGripperBuilder {
        this._name = name;
        return this.realBuilder;
    }

    checkNamePresent(): boolean {
        if (this._name == null){
            MonitoringVacuumGripperErrorCollector.reportNameInvalid(this);
        }
        return this._name != null;
    }

    public displayName(displayName: string): MonitoringVacuumGripperBuilder {
        this._displayName = displayName;
        return this.realBuilder;
    }

    checkDisplayNamePresent(): boolean {
        if (this._displayName == null){
            MonitoringVacuumGripperErrorCollector.reportDisplayNameInvalid(this);
        }
        return this._displayName != null;
    }

    public mqttTopic(mqttTopic: string): MonitoringVacuumGripperBuilder {
        this._mqttTopic = mqttTopic;
        return this.realBuilder;
    }

    checkMqttTopicPresent(): boolean {
        if (this._mqttTopic == null){
            MonitoringVacuumGripperErrorCollector.reportMqttTopicInvalid(this);
        }
        return this._mqttTopic != null;
    }

    public state(state: MachineState): MonitoringVacuumGripperBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            MonitoringVacuumGripperErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public temperature(temperature: number): MonitoringVacuumGripperBuilder {
        this._temperature = temperature;
        return this.realBuilder;
    }

    checkTemperaturePresent(): boolean {
        if (this._temperature == null){
            MonitoringVacuumGripperErrorCollector.reportTemperatureInvalid(this);
        }
        return this._temperature != null;
    }

    public rpm(rpm: number): MonitoringVacuumGripperBuilder {
        this._rpm = rpm;
        return this.realBuilder;
    }

    checkRpmPresent(): boolean {
        if (this._rpm == null){
            MonitoringVacuumGripperErrorCollector.reportRpmInvalid(this);
        }
        return this._rpm != null;
    }

    public co2PerEvent(co2PerEvent: number): MonitoringVacuumGripperBuilder {
        this._co2PerEvent = co2PerEvent;
        return this.realBuilder;
    }

    checkCo2PerEventPresent(): boolean {
        if (this._co2PerEvent == null){
            MonitoringVacuumGripperErrorCollector.reportCo2PerEventInvalid(this);
        }
        return this._co2PerEvent != null;
    }

    public electricityKwhPerEvent(electricityKwhPerEvent: number): MonitoringVacuumGripperBuilder {
        this._electricityKwhPerEvent = electricityKwhPerEvent;
        return this.realBuilder;
    }

    checkElectricityKwhPerEventPresent(): boolean {
        if (this._electricityKwhPerEvent == null){
            MonitoringVacuumGripperErrorCollector.reportElectricityKwhPerEventInvalid(this);
        }
        return this._electricityKwhPerEvent != null;
    }

    public lastMaintenance(lastMaintenance: string): MonitoringVacuumGripperBuilder {
        this._lastMaintenance = lastMaintenance;
        return this.realBuilder;
    }

    checkLastMaintenancePresent(): boolean {
        if (this._lastMaintenance == null){
            MonitoringVacuumGripperErrorCollector.reportLastMaintenanceInvalid(this);
        }
        return this._lastMaintenance != null;
    }

    public maintenanceDue(maintenanceDue: string): MonitoringVacuumGripperBuilder {
        this._maintenanceDue = maintenanceDue;
        return this.realBuilder;
    }

    checkMaintenanceDuePresent(): boolean {
        if (this._maintenanceDue == null){
            MonitoringVacuumGripperErrorCollector.reportMaintenanceDueInvalid(this);
        }
        return this._maintenanceDue != null;
    }

    public registrationIndex(registrationIndex: number): MonitoringVacuumGripperBuilder {
        this._registrationIndex = registrationIndex;
        return this.realBuilder;
    }

    checkRegistrationIndexPresent(): boolean {
        if (this._registrationIndex == null){
            MonitoringVacuumGripperErrorCollector.reportRegistrationIndexInvalid(this);
        }
        return this._registrationIndex != null;
    }

    public lineIndex(lineIndex: number): MonitoringVacuumGripperBuilder {
        this._lineIndex = lineIndex;
        return this.realBuilder;
    }

    checkLineIndexPresent(): boolean {
        if (this._lineIndex == null){
            MonitoringVacuumGripperErrorCollector.reportLineIndexInvalid(this);
        }
        return this._lineIndex != null;
    }

    public async build(): Promise<(MonitoringVacuumGripper | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addMonitoringVacuumGripper(this);
            }
            this.monitoringVacuumGripperObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkActVerticalUpPresent() && this.checkActVerticalUp()), (this.checkActVerticalDownPresent() && this.checkActVerticalDown())), (this.checkActRotRightPresent() && this.checkActRotRight())), (this.checkActRotLeftPresent() && this.checkActRotLeft())), (this.checkActArmOutPresent() && this.checkActArmOut())), (this.checkActArmInPresent() && this.checkActArmIn())), (this.checkCompressorOnPresent() && this.checkCompressorOn())), (this.checkValvePresent() && this.checkValve())), (this.checkRotationPresent() && this.checkRotation())), (this.checkHeightPresent() && this.checkHeight())), (this.checkForwardPresent() && this.checkForward())), (this.checkNamePresent() && this.checkName())), (this.checkDisplayNamePresent() && this.checkDisplayName())), (this.checkMqttTopicPresent() && this.checkMqttTopic())), (this.checkStatePresent() && this.checkState())), (this.checkTemperaturePresent() && this.checkTemperature())), (this.checkRpmPresent() && this.checkRpm())), (this.checkCo2PerEventPresent() && this.checkCo2PerEvent())), (this.checkElectricityKwhPerEventPresent() && this.checkElectricityKwhPerEvent())), (this.checkLastMaintenancePresent() && this.checkLastMaintenance())), (this.checkMaintenanceDuePresent() && this.checkMaintenanceDue())), (this.checkRegistrationIndexPresent() && this.checkRegistrationIndex())), (this.checkLineIndexPresent() && this.checkLineIndex()));
    }
    public  __className: string = "MonitoringVacuumGripper";
}
MonitoringVacuumGripperBuilder["__class"] = "dtps.MonitoringVacuumGripperBuilder";
MonitoringVacuumGripperBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { MonitoringVacuumGripperErrorCollector } from 'dtps/MonitoringVacuumGripperErrorCollector';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

