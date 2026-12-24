/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MonitoringVacuumGripperErrorCollector {
    static instance: MonitoringVacuumGripperErrorCollector = null;

    observers: IUMLPList<MonitoringVacuumGripperErrorObserver>;

    public static init() {
        MonitoringVacuumGripperErrorCollector.instance = new MonitoringVacuumGripperErrorCollector();
    }

    public static initMe(errorCollector: MonitoringVacuumGripperErrorCollector) {
        MonitoringVacuumGripperErrorCollector.instance = errorCollector;
    }

    public static getInstance(): MonitoringVacuumGripperErrorCollector {
        if (MonitoringVacuumGripperErrorCollector.instance == null){
            MonitoringVacuumGripperErrorCollector.init();
        }
        return MonitoringVacuumGripperErrorCollector.instance;
    }

    public static async addErrorObserver(observer: MonitoringVacuumGripperErrorObserver) {
        await MonitoringVacuumGripperErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: MonitoringVacuumGripperErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: MonitoringVacuumGripperErrorObserver): Promise<boolean> {
        return await MonitoringVacuumGripperErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: MonitoringVacuumGripperErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: MonitoringVacuumGripperErrorObserver): Promise<boolean> {
        return await MonitoringVacuumGripperErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: MonitoringVacuumGripperErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportActVerticalUpInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportActVerticalUpInvalid(o);
    }

    _reportActVerticalUpInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildActVerticalUpInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActVerticalUpInvalid(o, msg)
        })(msg));
    }

    _buildActVerticalUpInvalidMsg(o: MonitoringVacuumGripper): string {
        return "ActVerticalUp attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActVerticalDownInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportActVerticalDownInvalid(o);
    }

    _reportActVerticalDownInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildActVerticalDownInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActVerticalDownInvalid(o, msg)
        })(msg));
    }

    _buildActVerticalDownInvalidMsg(o: MonitoringVacuumGripper): string {
        return "ActVerticalDown attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActRotRightInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportActRotRightInvalid(o);
    }

    _reportActRotRightInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildActRotRightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActRotRightInvalid(o, msg)
        })(msg));
    }

    _buildActRotRightInvalidMsg(o: MonitoringVacuumGripper): string {
        return "ActRotRight attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActRotLeftInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportActRotLeftInvalid(o);
    }

    _reportActRotLeftInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildActRotLeftInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActRotLeftInvalid(o, msg)
        })(msg));
    }

    _buildActRotLeftInvalidMsg(o: MonitoringVacuumGripper): string {
        return "ActRotLeft attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActArmOutInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportActArmOutInvalid(o);
    }

    _reportActArmOutInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildActArmOutInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActArmOutInvalid(o, msg)
        })(msg));
    }

    _buildActArmOutInvalidMsg(o: MonitoringVacuumGripper): string {
        return "ActArmOut attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActArmInInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportActArmInInvalid(o);
    }

    _reportActArmInInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildActArmInInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActArmInInvalid(o, msg)
        })(msg));
    }

    _buildActArmInInvalidMsg(o: MonitoringVacuumGripper): string {
        return "ActArmIn attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCompressorOnInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportCompressorOnInvalid(o);
    }

    _reportCompressorOnInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildCompressorOnInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCompressorOnInvalid(o, msg)
        })(msg));
    }

    _buildCompressorOnInvalidMsg(o: MonitoringVacuumGripper): string {
        return "CompressorOn attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportValveInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportValveInvalid(o);
    }

    _reportValveInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildValveInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyValveInvalid(o, msg)
        })(msg));
    }

    _buildValveInvalidMsg(o: MonitoringVacuumGripper): string {
        return "Valve attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRotationInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportRotationInvalid(o);
    }

    _reportRotationInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildRotationInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRotationInvalid(o, msg)
        })(msg));
    }

    _buildRotationInvalidMsg(o: MonitoringVacuumGripper): string {
        return "Rotation attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportHeightInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportHeightInvalid(o);
    }

    _reportHeightInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildHeightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyHeightInvalid(o, msg)
        })(msg));
    }

    _buildHeightInvalidMsg(o: MonitoringVacuumGripper): string {
        return "Height attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportForwardInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportForwardInvalid(o);
    }

    _reportForwardInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyForwardInvalid(o, msg)
        })(msg));
    }

    _buildForwardInvalidMsg(o: MonitoringVacuumGripper): string {
        return "Forward attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportNameInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: MonitoringVacuumGripper): string {
        return "Name attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportDisplayNameInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportDisplayNameInvalid(o);
    }

    _reportDisplayNameInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildDisplayNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDisplayNameInvalid(o, msg)
        })(msg));
    }

    _buildDisplayNameInvalidMsg(o: MonitoringVacuumGripper): string {
        return "DisplayName attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMqttTopicInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportMqttTopicInvalid(o);
    }

    _reportMqttTopicInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildMqttTopicInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMqttTopicInvalid(o, msg)
        })(msg));
    }

    _buildMqttTopicInvalidMsg(o: MonitoringVacuumGripper): string {
        return "MqttTopic attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: MonitoringVacuumGripper): string {
        return "State attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTemperatureInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportTemperatureInvalid(o);
    }

    _reportTemperatureInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildTemperatureInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTemperatureInvalid(o, msg)
        })(msg));
    }

    _buildTemperatureInvalidMsg(o: MonitoringVacuumGripper): string {
        return "Temperature attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRpmInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportRpmInvalid(o);
    }

    _reportRpmInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildRpmInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRpmInvalid(o, msg)
        })(msg));
    }

    _buildRpmInvalidMsg(o: MonitoringVacuumGripper): string {
        return "Rpm attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCo2PerEventInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportCo2PerEventInvalid(o);
    }

    _reportCo2PerEventInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildCo2PerEventInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCo2PerEventInvalid(o, msg)
        })(msg));
    }

    _buildCo2PerEventInvalidMsg(o: MonitoringVacuumGripper): string {
        return "Co2PerEvent attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportElectricityKwhPerEventInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportElectricityKwhPerEventInvalid(o);
    }

    _reportElectricityKwhPerEventInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildElectricityKwhPerEventInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyElectricityKwhPerEventInvalid(o, msg)
        })(msg));
    }

    _buildElectricityKwhPerEventInvalidMsg(o: MonitoringVacuumGripper): string {
        return "ElectricityKwhPerEvent attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLastMaintenanceInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportLastMaintenanceInvalid(o);
    }

    _reportLastMaintenanceInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildLastMaintenanceInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLastMaintenanceInvalid(o, msg)
        })(msg));
    }

    _buildLastMaintenanceInvalidMsg(o: MonitoringVacuumGripper): string {
        return "LastMaintenance attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMaintenanceDueInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportMaintenanceDueInvalid(o);
    }

    _reportMaintenanceDueInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildMaintenanceDueInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMaintenanceDueInvalid(o, msg)
        })(msg));
    }

    _buildMaintenanceDueInvalidMsg(o: MonitoringVacuumGripper): string {
        return "MaintenanceDue attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRegistrationIndexInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportRegistrationIndexInvalid(o);
    }

    _reportRegistrationIndexInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildRegistrationIndexInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRegistrationIndexInvalid(o, msg)
        })(msg));
    }

    _buildRegistrationIndexInvalidMsg(o: MonitoringVacuumGripper): string {
        return "RegistrationIndex attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLineIndexInvalid(o: MonitoringVacuumGripper) {
        MonitoringVacuumGripperErrorCollector.getInstance()._reportLineIndexInvalid(o);
    }

    _reportLineIndexInvalid(o: MonitoringVacuumGripper) {
        const msg: string = this._buildLineIndexInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLineIndexInvalid(o, msg)
        })(msg));
    }

    _buildLineIndexInvalidMsg(o: MonitoringVacuumGripper): string {
        return "LineIndex attribute of MonitoringVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
MonitoringVacuumGripperErrorCollector["__class"] = "dtps.MonitoringVacuumGripperErrorCollector";




import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { MonitoringVacuumGripperErrorObserver } from 'dtps/MonitoringVacuumGripperErrorObserver';

