/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MonitoringSortingLineErrorCollector {
    static instance: MonitoringSortingLineErrorCollector = null;

    observers: IUMLPList<MonitoringSortingLineErrorObserver>;

    public static init() {
        MonitoringSortingLineErrorCollector.instance = new MonitoringSortingLineErrorCollector();
    }

    public static initMe(errorCollector: MonitoringSortingLineErrorCollector) {
        MonitoringSortingLineErrorCollector.instance = errorCollector;
    }

    public static getInstance(): MonitoringSortingLineErrorCollector {
        if (MonitoringSortingLineErrorCollector.instance == null){
            MonitoringSortingLineErrorCollector.init();
        }
        return MonitoringSortingLineErrorCollector.instance;
    }

    public static async addErrorObserver(observer: MonitoringSortingLineErrorObserver) {
        await MonitoringSortingLineErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: MonitoringSortingLineErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: MonitoringSortingLineErrorObserver): Promise<boolean> {
        return await MonitoringSortingLineErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: MonitoringSortingLineErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: MonitoringSortingLineErrorObserver): Promise<boolean> {
        return await MonitoringSortingLineErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: MonitoringSortingLineErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportConveyorRunningInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportConveyorRunningInvalid(o);
    }

    _reportConveyorRunningInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildConveyorRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorRunningInvalid(o, msg)
        })(msg));
    }

    _buildConveyorRunningInvalidMsg(o: MonitoringSortingLine): string {
        return "ConveyorRunning attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCompressorRunningInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportCompressorRunningInvalid(o);
    }

    _reportCompressorRunningInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildCompressorRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCompressorRunningInvalid(o, msg)
        })(msg));
    }

    _buildCompressorRunningInvalidMsg(o: MonitoringSortingLine): string {
        return "CompressorRunning attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActRedEjectorInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportActRedEjectorInvalid(o);
    }

    _reportActRedEjectorInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildActRedEjectorInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActRedEjectorInvalid(o, msg)
        })(msg));
    }

    _buildActRedEjectorInvalidMsg(o: MonitoringSortingLine): string {
        return "ActRedEjector attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportNameInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: MonitoringSortingLine): string {
        return "Name attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportDisplayNameInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportDisplayNameInvalid(o);
    }

    _reportDisplayNameInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildDisplayNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDisplayNameInvalid(o, msg)
        })(msg));
    }

    _buildDisplayNameInvalidMsg(o: MonitoringSortingLine): string {
        return "DisplayName attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMqttTopicInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportMqttTopicInvalid(o);
    }

    _reportMqttTopicInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildMqttTopicInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMqttTopicInvalid(o, msg)
        })(msg));
    }

    _buildMqttTopicInvalidMsg(o: MonitoringSortingLine): string {
        return "MqttTopic attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: MonitoringSortingLine): string {
        return "State attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTemperatureInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportTemperatureInvalid(o);
    }

    _reportTemperatureInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildTemperatureInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTemperatureInvalid(o, msg)
        })(msg));
    }

    _buildTemperatureInvalidMsg(o: MonitoringSortingLine): string {
        return "Temperature attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRpmInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportRpmInvalid(o);
    }

    _reportRpmInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildRpmInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRpmInvalid(o, msg)
        })(msg));
    }

    _buildRpmInvalidMsg(o: MonitoringSortingLine): string {
        return "Rpm attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCo2PerEventInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportCo2PerEventInvalid(o);
    }

    _reportCo2PerEventInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildCo2PerEventInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCo2PerEventInvalid(o, msg)
        })(msg));
    }

    _buildCo2PerEventInvalidMsg(o: MonitoringSortingLine): string {
        return "Co2PerEvent attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportElectricityKwhPerEventInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportElectricityKwhPerEventInvalid(o);
    }

    _reportElectricityKwhPerEventInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildElectricityKwhPerEventInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyElectricityKwhPerEventInvalid(o, msg)
        })(msg));
    }

    _buildElectricityKwhPerEventInvalidMsg(o: MonitoringSortingLine): string {
        return "ElectricityKwhPerEvent attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLastMaintenanceInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportLastMaintenanceInvalid(o);
    }

    _reportLastMaintenanceInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildLastMaintenanceInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLastMaintenanceInvalid(o, msg)
        })(msg));
    }

    _buildLastMaintenanceInvalidMsg(o: MonitoringSortingLine): string {
        return "LastMaintenance attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMaintenanceDueInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportMaintenanceDueInvalid(o);
    }

    _reportMaintenanceDueInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildMaintenanceDueInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMaintenanceDueInvalid(o, msg)
        })(msg));
    }

    _buildMaintenanceDueInvalidMsg(o: MonitoringSortingLine): string {
        return "MaintenanceDue attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRegistrationIndexInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportRegistrationIndexInvalid(o);
    }

    _reportRegistrationIndexInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildRegistrationIndexInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRegistrationIndexInvalid(o, msg)
        })(msg));
    }

    _buildRegistrationIndexInvalidMsg(o: MonitoringSortingLine): string {
        return "RegistrationIndex attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLineIndexInvalid(o: MonitoringSortingLine) {
        MonitoringSortingLineErrorCollector.getInstance()._reportLineIndexInvalid(o);
    }

    _reportLineIndexInvalid(o: MonitoringSortingLine) {
        const msg: string = this._buildLineIndexInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLineIndexInvalid(o, msg)
        })(msg));
    }

    _buildLineIndexInvalidMsg(o: MonitoringSortingLine): string {
        return "LineIndex attribute of MonitoringSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
MonitoringSortingLineErrorCollector["__class"] = "dtps.MonitoringSortingLineErrorCollector";




import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { MonitoringSortingLineErrorObserver } from 'dtps/MonitoringSortingLineErrorObserver';

