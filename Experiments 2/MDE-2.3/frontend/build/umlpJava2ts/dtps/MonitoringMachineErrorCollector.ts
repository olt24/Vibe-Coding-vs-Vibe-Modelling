/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MonitoringMachineErrorCollector {
    static instance: MonitoringMachineErrorCollector = null;

    observers: IUMLPList<MonitoringMachineErrorObserver>;

    public static init() {
        MonitoringMachineErrorCollector.instance = new MonitoringMachineErrorCollector();
    }

    public static initMe(errorCollector: MonitoringMachineErrorCollector) {
        MonitoringMachineErrorCollector.instance = errorCollector;
    }

    public static getInstance(): MonitoringMachineErrorCollector {
        if (MonitoringMachineErrorCollector.instance == null){
            MonitoringMachineErrorCollector.init();
        }
        return MonitoringMachineErrorCollector.instance;
    }

    public static async addErrorObserver(observer: MonitoringMachineErrorObserver) {
        await MonitoringMachineErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: MonitoringMachineErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: MonitoringMachineErrorObserver): Promise<boolean> {
        return await MonitoringMachineErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: MonitoringMachineErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: MonitoringMachineErrorObserver): Promise<boolean> {
        return await MonitoringMachineErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: MonitoringMachineErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportNameInvalid(o: MonitoringMachine) {
        MonitoringMachineErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: MonitoringMachine) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: MonitoringMachine): string {
        return "Name attribute of MonitoringMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportDisplayNameInvalid(o: MonitoringMachine) {
        MonitoringMachineErrorCollector.getInstance()._reportDisplayNameInvalid(o);
    }

    _reportDisplayNameInvalid(o: MonitoringMachine) {
        const msg: string = this._buildDisplayNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDisplayNameInvalid(o, msg)
        })(msg));
    }

    _buildDisplayNameInvalidMsg(o: MonitoringMachine): string {
        return "DisplayName attribute of MonitoringMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMqttTopicInvalid(o: MonitoringMachine) {
        MonitoringMachineErrorCollector.getInstance()._reportMqttTopicInvalid(o);
    }

    _reportMqttTopicInvalid(o: MonitoringMachine) {
        const msg: string = this._buildMqttTopicInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMqttTopicInvalid(o, msg)
        })(msg));
    }

    _buildMqttTopicInvalidMsg(o: MonitoringMachine): string {
        return "MqttTopic attribute of MonitoringMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: MonitoringMachine) {
        MonitoringMachineErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: MonitoringMachine) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: MonitoringMachine): string {
        return "State attribute of MonitoringMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTemperatureInvalid(o: MonitoringMachine) {
        MonitoringMachineErrorCollector.getInstance()._reportTemperatureInvalid(o);
    }

    _reportTemperatureInvalid(o: MonitoringMachine) {
        const msg: string = this._buildTemperatureInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTemperatureInvalid(o, msg)
        })(msg));
    }

    _buildTemperatureInvalidMsg(o: MonitoringMachine): string {
        return "Temperature attribute of MonitoringMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRpmInvalid(o: MonitoringMachine) {
        MonitoringMachineErrorCollector.getInstance()._reportRpmInvalid(o);
    }

    _reportRpmInvalid(o: MonitoringMachine) {
        const msg: string = this._buildRpmInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRpmInvalid(o, msg)
        })(msg));
    }

    _buildRpmInvalidMsg(o: MonitoringMachine): string {
        return "Rpm attribute of MonitoringMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCo2PerEventInvalid(o: MonitoringMachine) {
        MonitoringMachineErrorCollector.getInstance()._reportCo2PerEventInvalid(o);
    }

    _reportCo2PerEventInvalid(o: MonitoringMachine) {
        const msg: string = this._buildCo2PerEventInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCo2PerEventInvalid(o, msg)
        })(msg));
    }

    _buildCo2PerEventInvalidMsg(o: MonitoringMachine): string {
        return "Co2PerEvent attribute of MonitoringMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportElectricityKwhPerEventInvalid(o: MonitoringMachine) {
        MonitoringMachineErrorCollector.getInstance()._reportElectricityKwhPerEventInvalid(o);
    }

    _reportElectricityKwhPerEventInvalid(o: MonitoringMachine) {
        const msg: string = this._buildElectricityKwhPerEventInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyElectricityKwhPerEventInvalid(o, msg)
        })(msg));
    }

    _buildElectricityKwhPerEventInvalidMsg(o: MonitoringMachine): string {
        return "ElectricityKwhPerEvent attribute of MonitoringMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLastMaintenanceInvalid(o: MonitoringMachine) {
        MonitoringMachineErrorCollector.getInstance()._reportLastMaintenanceInvalid(o);
    }

    _reportLastMaintenanceInvalid(o: MonitoringMachine) {
        const msg: string = this._buildLastMaintenanceInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLastMaintenanceInvalid(o, msg)
        })(msg));
    }

    _buildLastMaintenanceInvalidMsg(o: MonitoringMachine): string {
        return "LastMaintenance attribute of MonitoringMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMaintenanceDueInvalid(o: MonitoringMachine) {
        MonitoringMachineErrorCollector.getInstance()._reportMaintenanceDueInvalid(o);
    }

    _reportMaintenanceDueInvalid(o: MonitoringMachine) {
        const msg: string = this._buildMaintenanceDueInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMaintenanceDueInvalid(o, msg)
        })(msg));
    }

    _buildMaintenanceDueInvalidMsg(o: MonitoringMachine): string {
        return "MaintenanceDue attribute of MonitoringMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRegistrationIndexInvalid(o: MonitoringMachine) {
        MonitoringMachineErrorCollector.getInstance()._reportRegistrationIndexInvalid(o);
    }

    _reportRegistrationIndexInvalid(o: MonitoringMachine) {
        const msg: string = this._buildRegistrationIndexInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRegistrationIndexInvalid(o, msg)
        })(msg));
    }

    _buildRegistrationIndexInvalidMsg(o: MonitoringMachine): string {
        return "RegistrationIndex attribute of MonitoringMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLineIndexInvalid(o: MonitoringMachine) {
        MonitoringMachineErrorCollector.getInstance()._reportLineIndexInvalid(o);
    }

    _reportLineIndexInvalid(o: MonitoringMachine) {
        const msg: string = this._buildLineIndexInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLineIndexInvalid(o, msg)
        })(msg));
    }

    _buildLineIndexInvalidMsg(o: MonitoringMachine): string {
        return "LineIndex attribute of MonitoringMachine with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
MonitoringMachineErrorCollector["__class"] = "dtps.MonitoringMachineErrorCollector";




import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MonitoringMachineErrorObserver } from 'dtps/MonitoringMachineErrorObserver';

