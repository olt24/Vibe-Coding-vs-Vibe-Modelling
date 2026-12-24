/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MonitoringConveyorBeltErrorCollector {
    static instance: MonitoringConveyorBeltErrorCollector = null;

    observers: IUMLPList<MonitoringConveyorBeltErrorObserver>;

    public static init() {
        MonitoringConveyorBeltErrorCollector.instance = new MonitoringConveyorBeltErrorCollector();
    }

    public static initMe(errorCollector: MonitoringConveyorBeltErrorCollector) {
        MonitoringConveyorBeltErrorCollector.instance = errorCollector;
    }

    public static getInstance(): MonitoringConveyorBeltErrorCollector {
        if (MonitoringConveyorBeltErrorCollector.instance == null){
            MonitoringConveyorBeltErrorCollector.init();
        }
        return MonitoringConveyorBeltErrorCollector.instance;
    }

    public static async addErrorObserver(observer: MonitoringConveyorBeltErrorObserver) {
        await MonitoringConveyorBeltErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: MonitoringConveyorBeltErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: MonitoringConveyorBeltErrorObserver): Promise<boolean> {
        return await MonitoringConveyorBeltErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: MonitoringConveyorBeltErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: MonitoringConveyorBeltErrorObserver): Promise<boolean> {
        return await MonitoringConveyorBeltErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: MonitoringConveyorBeltErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportForwardInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportForwardInvalid(o);
    }

    _reportForwardInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyForwardInvalid(o, msg)
        })(msg));
    }

    _buildForwardInvalidMsg(o: MonitoringConveyorBelt): string {
        return "Forward attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConveyorRunningInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportConveyorRunningInvalid(o);
    }

    _reportConveyorRunningInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildConveyorRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorRunningInvalid(o, msg)
        })(msg));
    }

    _buildConveyorRunningInvalidMsg(o: MonitoringConveyorBelt): string {
        return "ConveyorRunning attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportNameInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: MonitoringConveyorBelt): string {
        return "Name attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportDisplayNameInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportDisplayNameInvalid(o);
    }

    _reportDisplayNameInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildDisplayNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDisplayNameInvalid(o, msg)
        })(msg));
    }

    _buildDisplayNameInvalidMsg(o: MonitoringConveyorBelt): string {
        return "DisplayName attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMqttTopicInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportMqttTopicInvalid(o);
    }

    _reportMqttTopicInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildMqttTopicInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMqttTopicInvalid(o, msg)
        })(msg));
    }

    _buildMqttTopicInvalidMsg(o: MonitoringConveyorBelt): string {
        return "MqttTopic attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: MonitoringConveyorBelt): string {
        return "State attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTemperatureInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportTemperatureInvalid(o);
    }

    _reportTemperatureInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildTemperatureInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTemperatureInvalid(o, msg)
        })(msg));
    }

    _buildTemperatureInvalidMsg(o: MonitoringConveyorBelt): string {
        return "Temperature attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRpmInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportRpmInvalid(o);
    }

    _reportRpmInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildRpmInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRpmInvalid(o, msg)
        })(msg));
    }

    _buildRpmInvalidMsg(o: MonitoringConveyorBelt): string {
        return "Rpm attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCo2PerEventInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportCo2PerEventInvalid(o);
    }

    _reportCo2PerEventInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildCo2PerEventInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCo2PerEventInvalid(o, msg)
        })(msg));
    }

    _buildCo2PerEventInvalidMsg(o: MonitoringConveyorBelt): string {
        return "Co2PerEvent attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportElectricityKwhPerEventInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportElectricityKwhPerEventInvalid(o);
    }

    _reportElectricityKwhPerEventInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildElectricityKwhPerEventInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyElectricityKwhPerEventInvalid(o, msg)
        })(msg));
    }

    _buildElectricityKwhPerEventInvalidMsg(o: MonitoringConveyorBelt): string {
        return "ElectricityKwhPerEvent attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLastMaintenanceInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportLastMaintenanceInvalid(o);
    }

    _reportLastMaintenanceInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildLastMaintenanceInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLastMaintenanceInvalid(o, msg)
        })(msg));
    }

    _buildLastMaintenanceInvalidMsg(o: MonitoringConveyorBelt): string {
        return "LastMaintenance attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMaintenanceDueInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportMaintenanceDueInvalid(o);
    }

    _reportMaintenanceDueInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildMaintenanceDueInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMaintenanceDueInvalid(o, msg)
        })(msg));
    }

    _buildMaintenanceDueInvalidMsg(o: MonitoringConveyorBelt): string {
        return "MaintenanceDue attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRegistrationIndexInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportRegistrationIndexInvalid(o);
    }

    _reportRegistrationIndexInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildRegistrationIndexInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRegistrationIndexInvalid(o, msg)
        })(msg));
    }

    _buildRegistrationIndexInvalidMsg(o: MonitoringConveyorBelt): string {
        return "RegistrationIndex attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLineIndexInvalid(o: MonitoringConveyorBelt) {
        MonitoringConveyorBeltErrorCollector.getInstance()._reportLineIndexInvalid(o);
    }

    _reportLineIndexInvalid(o: MonitoringConveyorBelt) {
        const msg: string = this._buildLineIndexInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLineIndexInvalid(o, msg)
        })(msg));
    }

    _buildLineIndexInvalidMsg(o: MonitoringConveyorBelt): string {
        return "LineIndex attribute of MonitoringConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
MonitoringConveyorBeltErrorCollector["__class"] = "dtps.MonitoringConveyorBeltErrorCollector";




import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { MonitoringConveyorBeltErrorObserver } from 'dtps/MonitoringConveyorBeltErrorObserver';

