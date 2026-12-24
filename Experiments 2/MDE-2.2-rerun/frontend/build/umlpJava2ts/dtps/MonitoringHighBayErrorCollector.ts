/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MonitoringHighBayErrorCollector {
    static instance: MonitoringHighBayErrorCollector = null;

    observers: IUMLPList<MonitoringHighBayErrorObserver>;

    public static init() {
        MonitoringHighBayErrorCollector.instance = new MonitoringHighBayErrorCollector();
    }

    public static initMe(errorCollector: MonitoringHighBayErrorCollector) {
        MonitoringHighBayErrorCollector.instance = errorCollector;
    }

    public static getInstance(): MonitoringHighBayErrorCollector {
        if (MonitoringHighBayErrorCollector.instance == null){
            MonitoringHighBayErrorCollector.init();
        }
        return MonitoringHighBayErrorCollector.instance;
    }

    public static async addErrorObserver(observer: MonitoringHighBayErrorObserver) {
        await MonitoringHighBayErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: MonitoringHighBayErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: MonitoringHighBayErrorObserver): Promise<boolean> {
        return await MonitoringHighBayErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: MonitoringHighBayErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: MonitoringHighBayErrorObserver): Promise<boolean> {
        return await MonitoringHighBayErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: MonitoringHighBayErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportActDownInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportActDownInvalid(o);
    }

    _reportActDownInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildActDownInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActDownInvalid(o, msg)
        })(msg));
    }

    _buildActDownInvalidMsg(o: MonitoringHighBay): string {
        return "ActDown attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActUpInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportActUpInvalid(o);
    }

    _reportActUpInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildActUpInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActUpInvalid(o, msg)
        })(msg));
    }

    _buildActUpInvalidMsg(o: MonitoringHighBay): string {
        return "ActUp attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActCantileverForwardInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportActCantileverForwardInvalid(o);
    }

    _reportActCantileverForwardInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildActCantileverForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActCantileverForwardInvalid(o, msg)
        })(msg));
    }

    _buildActCantileverForwardInvalidMsg(o: MonitoringHighBay): string {
        return "ActCantileverForward attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActCantileverBackwardInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportActCantileverBackwardInvalid(o);
    }

    _reportActCantileverBackwardInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildActCantileverBackwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActCantileverBackwardInvalid(o, msg)
        })(msg));
    }

    _buildActCantileverBackwardInvalidMsg(o: MonitoringHighBay): string {
        return "ActCantileverBackward attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportNameInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: MonitoringHighBay): string {
        return "Name attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportDisplayNameInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportDisplayNameInvalid(o);
    }

    _reportDisplayNameInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildDisplayNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDisplayNameInvalid(o, msg)
        })(msg));
    }

    _buildDisplayNameInvalidMsg(o: MonitoringHighBay): string {
        return "DisplayName attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMqttTopicInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportMqttTopicInvalid(o);
    }

    _reportMqttTopicInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildMqttTopicInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMqttTopicInvalid(o, msg)
        })(msg));
    }

    _buildMqttTopicInvalidMsg(o: MonitoringHighBay): string {
        return "MqttTopic attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: MonitoringHighBay): string {
        return "State attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTemperatureInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportTemperatureInvalid(o);
    }

    _reportTemperatureInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildTemperatureInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTemperatureInvalid(o, msg)
        })(msg));
    }

    _buildTemperatureInvalidMsg(o: MonitoringHighBay): string {
        return "Temperature attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRpmInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportRpmInvalid(o);
    }

    _reportRpmInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildRpmInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRpmInvalid(o, msg)
        })(msg));
    }

    _buildRpmInvalidMsg(o: MonitoringHighBay): string {
        return "Rpm attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCo2PerEventInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportCo2PerEventInvalid(o);
    }

    _reportCo2PerEventInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildCo2PerEventInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCo2PerEventInvalid(o, msg)
        })(msg));
    }

    _buildCo2PerEventInvalidMsg(o: MonitoringHighBay): string {
        return "Co2PerEvent attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportElectricityKwhPerEventInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportElectricityKwhPerEventInvalid(o);
    }

    _reportElectricityKwhPerEventInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildElectricityKwhPerEventInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyElectricityKwhPerEventInvalid(o, msg)
        })(msg));
    }

    _buildElectricityKwhPerEventInvalidMsg(o: MonitoringHighBay): string {
        return "ElectricityKwhPerEvent attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLastMaintenanceInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportLastMaintenanceInvalid(o);
    }

    _reportLastMaintenanceInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildLastMaintenanceInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLastMaintenanceInvalid(o, msg)
        })(msg));
    }

    _buildLastMaintenanceInvalidMsg(o: MonitoringHighBay): string {
        return "LastMaintenance attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMaintenanceDueInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportMaintenanceDueInvalid(o);
    }

    _reportMaintenanceDueInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildMaintenanceDueInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMaintenanceDueInvalid(o, msg)
        })(msg));
    }

    _buildMaintenanceDueInvalidMsg(o: MonitoringHighBay): string {
        return "MaintenanceDue attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRegistrationIndexInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportRegistrationIndexInvalid(o);
    }

    _reportRegistrationIndexInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildRegistrationIndexInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRegistrationIndexInvalid(o, msg)
        })(msg));
    }

    _buildRegistrationIndexInvalidMsg(o: MonitoringHighBay): string {
        return "RegistrationIndex attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLineIndexInvalid(o: MonitoringHighBay) {
        MonitoringHighBayErrorCollector.getInstance()._reportLineIndexInvalid(o);
    }

    _reportLineIndexInvalid(o: MonitoringHighBay) {
        const msg: string = this._buildLineIndexInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLineIndexInvalid(o, msg)
        })(msg));
    }

    _buildLineIndexInvalidMsg(o: MonitoringHighBay): string {
        return "LineIndex attribute of MonitoringHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
MonitoringHighBayErrorCollector["__class"] = "dtps.MonitoringHighBayErrorCollector";




import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { MonitoringHighBayErrorObserver } from 'dtps/MonitoringHighBayErrorObserver';

