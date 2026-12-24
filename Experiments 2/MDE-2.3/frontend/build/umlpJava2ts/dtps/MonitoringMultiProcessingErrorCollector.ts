/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MonitoringMultiProcessingErrorCollector {
    static instance: MonitoringMultiProcessingErrorCollector = null;

    observers: IUMLPList<MonitoringMultiProcessingErrorObserver>;

    public static init() {
        MonitoringMultiProcessingErrorCollector.instance = new MonitoringMultiProcessingErrorCollector();
    }

    public static initMe(errorCollector: MonitoringMultiProcessingErrorCollector) {
        MonitoringMultiProcessingErrorCollector.instance = errorCollector;
    }

    public static getInstance(): MonitoringMultiProcessingErrorCollector {
        if (MonitoringMultiProcessingErrorCollector.instance == null){
            MonitoringMultiProcessingErrorCollector.init();
        }
        return MonitoringMultiProcessingErrorCollector.instance;
    }

    public static async addErrorObserver(observer: MonitoringMultiProcessingErrorObserver) {
        await MonitoringMultiProcessingErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: MonitoringMultiProcessingErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: MonitoringMultiProcessingErrorObserver): Promise<boolean> {
        return await MonitoringMultiProcessingErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: MonitoringMultiProcessingErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: MonitoringMultiProcessingErrorObserver): Promise<boolean> {
        return await MonitoringMultiProcessingErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: MonitoringMultiProcessingErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportConveyorRunningInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportConveyorRunningInvalid(o);
    }

    _reportConveyorRunningInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildConveyorRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorRunningInvalid(o, msg)
        })(msg));
    }

    _buildConveyorRunningInvalidMsg(o: MonitoringMultiProcessing): string {
        return "ConveyorRunning attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActOvenInwardInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportActOvenInwardInvalid(o);
    }

    _reportActOvenInwardInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildActOvenInwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActOvenInwardInvalid(o, msg)
        })(msg));
    }

    _buildActOvenInwardInvalidMsg(o: MonitoringMultiProcessing): string {
        return "ActOvenInward attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSensOvenInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportSensOvenInvalid(o);
    }

    _reportSensOvenInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildSensOvenInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySensOvenInvalid(o, msg)
        })(msg));
    }

    _buildSensOvenInvalidMsg(o: MonitoringMultiProcessing): string {
        return "SensOven attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportOvenLightInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportOvenLightInvalid(o);
    }

    _reportOvenLightInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildOvenLightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyOvenLightInvalid(o, msg)
        })(msg));
    }

    _buildOvenLightInvalidMsg(o: MonitoringMultiProcessing): string {
        return "OvenLight attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActGripperToOvenInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportActGripperToOvenInvalid(o);
    }

    _reportActGripperToOvenInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildActGripperToOvenInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActGripperToOvenInvalid(o, msg)
        })(msg));
    }

    _buildActGripperToOvenInvalidMsg(o: MonitoringMultiProcessing): string {
        return "ActGripperToOven attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSensTurntablePosVacuumInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportSensTurntablePosVacuumInvalid(o);
    }

    _reportSensTurntablePosVacuumInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildSensTurntablePosVacuumInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySensTurntablePosVacuumInvalid(o, msg)
        })(msg));
    }

    _buildSensTurntablePosVacuumInvalidMsg(o: MonitoringMultiProcessing): string {
        return "SensTurntablePosVacuum attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActRotClockwiseInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportActRotClockwiseInvalid(o);
    }

    _reportActRotClockwiseInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildActRotClockwiseInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActRotClockwiseInvalid(o, msg)
        })(msg));
    }

    _buildActRotClockwiseInvalidMsg(o: MonitoringMultiProcessing): string {
        return "ActRotClockwise attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSensTurntablePosSawInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportSensTurntablePosSawInvalid(o);
    }

    _reportSensTurntablePosSawInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildSensTurntablePosSawInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySensTurntablePosSawInvalid(o, msg)
        })(msg));
    }

    _buildSensTurntablePosSawInvalidMsg(o: MonitoringMultiProcessing): string {
        return "SensTurntablePosSaw attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActSawInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportActSawInvalid(o);
    }

    _reportActSawInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildActSawInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActSawInvalid(o, msg)
        })(msg));
    }

    _buildActSawInvalidMsg(o: MonitoringMultiProcessing): string {
        return "ActSaw attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConveyorForwardInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportConveyorForwardInvalid(o);
    }

    _reportConveyorForwardInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildConveyorForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorForwardInvalid(o, msg)
        })(msg));
    }

    _buildConveyorForwardInvalidMsg(o: MonitoringMultiProcessing): string {
        return "ConveyorForward attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCompressorInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportCompressorInvalid(o);
    }

    _reportCompressorInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildCompressorInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCompressorInvalid(o, msg)
        })(msg));
    }

    _buildCompressorInvalidMsg(o: MonitoringMultiProcessing): string {
        return "Compressor attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportNameInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: MonitoringMultiProcessing): string {
        return "Name attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportDisplayNameInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportDisplayNameInvalid(o);
    }

    _reportDisplayNameInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildDisplayNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDisplayNameInvalid(o, msg)
        })(msg));
    }

    _buildDisplayNameInvalidMsg(o: MonitoringMultiProcessing): string {
        return "DisplayName attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMqttTopicInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportMqttTopicInvalid(o);
    }

    _reportMqttTopicInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildMqttTopicInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMqttTopicInvalid(o, msg)
        })(msg));
    }

    _buildMqttTopicInvalidMsg(o: MonitoringMultiProcessing): string {
        return "MqttTopic attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: MonitoringMultiProcessing): string {
        return "State attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTemperatureInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportTemperatureInvalid(o);
    }

    _reportTemperatureInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildTemperatureInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTemperatureInvalid(o, msg)
        })(msg));
    }

    _buildTemperatureInvalidMsg(o: MonitoringMultiProcessing): string {
        return "Temperature attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRpmInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportRpmInvalid(o);
    }

    _reportRpmInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildRpmInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRpmInvalid(o, msg)
        })(msg));
    }

    _buildRpmInvalidMsg(o: MonitoringMultiProcessing): string {
        return "Rpm attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCo2PerEventInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportCo2PerEventInvalid(o);
    }

    _reportCo2PerEventInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildCo2PerEventInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCo2PerEventInvalid(o, msg)
        })(msg));
    }

    _buildCo2PerEventInvalidMsg(o: MonitoringMultiProcessing): string {
        return "Co2PerEvent attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportElectricityKwhPerEventInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportElectricityKwhPerEventInvalid(o);
    }

    _reportElectricityKwhPerEventInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildElectricityKwhPerEventInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyElectricityKwhPerEventInvalid(o, msg)
        })(msg));
    }

    _buildElectricityKwhPerEventInvalidMsg(o: MonitoringMultiProcessing): string {
        return "ElectricityKwhPerEvent attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLastMaintenanceInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportLastMaintenanceInvalid(o);
    }

    _reportLastMaintenanceInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildLastMaintenanceInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLastMaintenanceInvalid(o, msg)
        })(msg));
    }

    _buildLastMaintenanceInvalidMsg(o: MonitoringMultiProcessing): string {
        return "LastMaintenance attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMaintenanceDueInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportMaintenanceDueInvalid(o);
    }

    _reportMaintenanceDueInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildMaintenanceDueInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMaintenanceDueInvalid(o, msg)
        })(msg));
    }

    _buildMaintenanceDueInvalidMsg(o: MonitoringMultiProcessing): string {
        return "MaintenanceDue attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRegistrationIndexInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportRegistrationIndexInvalid(o);
    }

    _reportRegistrationIndexInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildRegistrationIndexInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRegistrationIndexInvalid(o, msg)
        })(msg));
    }

    _buildRegistrationIndexInvalidMsg(o: MonitoringMultiProcessing): string {
        return "RegistrationIndex attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLineIndexInvalid(o: MonitoringMultiProcessing) {
        MonitoringMultiProcessingErrorCollector.getInstance()._reportLineIndexInvalid(o);
    }

    _reportLineIndexInvalid(o: MonitoringMultiProcessing) {
        const msg: string = this._buildLineIndexInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLineIndexInvalid(o, msg)
        })(msg));
    }

    _buildLineIndexInvalidMsg(o: MonitoringMultiProcessing): string {
        return "LineIndex attribute of MonitoringMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
MonitoringMultiProcessingErrorCollector["__class"] = "dtps.MonitoringMultiProcessingErrorCollector";




import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { MonitoringMultiProcessingErrorObserver } from 'dtps/MonitoringMultiProcessingErrorObserver';

