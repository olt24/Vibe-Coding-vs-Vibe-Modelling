/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimulationParametersErrorCollector {
    static instance: SimulationParametersErrorCollector = null;

    observers: IUMLPList<SimulationParametersErrorObserver>;

    public static init() {
        SimulationParametersErrorCollector.instance = new SimulationParametersErrorCollector();
    }

    public static initMe(errorCollector: SimulationParametersErrorCollector) {
        SimulationParametersErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimulationParametersErrorCollector {
        if (SimulationParametersErrorCollector.instance == null){
            SimulationParametersErrorCollector.init();
        }
        return SimulationParametersErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimulationParametersErrorObserver) {
        await SimulationParametersErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimulationParametersErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimulationParametersErrorObserver): Promise<boolean> {
        return await SimulationParametersErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimulationParametersErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimulationParametersErrorObserver): Promise<boolean> {
        return await SimulationParametersErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimulationParametersErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportSimulationDaysInvalid(o: SimulationParameters) {
        SimulationParametersErrorCollector.getInstance()._reportSimulationDaysInvalid(o);
    }

    _reportSimulationDaysInvalid(o: SimulationParameters) {
        const msg: string = this._buildSimulationDaysInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySimulationDaysInvalid(o, msg)
        })(msg));
    }

    _buildSimulationDaysInvalidMsg(o: SimulationParameters): string {
        return "SimulationDays attribute of SimulationParameters with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSimulationHoursInvalid(o: SimulationParameters) {
        SimulationParametersErrorCollector.getInstance()._reportSimulationHoursInvalid(o);
    }

    _reportSimulationHoursInvalid(o: SimulationParameters) {
        const msg: string = this._buildSimulationHoursInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySimulationHoursInvalid(o, msg)
        })(msg));
    }

    _buildSimulationHoursInvalidMsg(o: SimulationParameters): string {
        return "SimulationHours attribute of SimulationParameters with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSimulationMinutesInvalid(o: SimulationParameters) {
        SimulationParametersErrorCollector.getInstance()._reportSimulationMinutesInvalid(o);
    }

    _reportSimulationMinutesInvalid(o: SimulationParameters) {
        const msg: string = this._buildSimulationMinutesInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySimulationMinutesInvalid(o, msg)
        })(msg));
    }

    _buildSimulationMinutesInvalidMsg(o: SimulationParameters): string {
        return "SimulationMinutes attribute of SimulationParameters with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSpeedMultiplierInvalid(o: SimulationParameters) {
        SimulationParametersErrorCollector.getInstance()._reportSpeedMultiplierInvalid(o);
    }

    _reportSpeedMultiplierInvalid(o: SimulationParameters) {
        const msg: string = this._buildSpeedMultiplierInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySpeedMultiplierInvalid(o, msg)
        })(msg));
    }

    _buildSpeedMultiplierInvalidMsg(o: SimulationParameters): string {
        return "SpeedMultiplier attribute of SimulationParameters with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportPackageGenerationIntervalInvalid(o: SimulationParameters) {
        SimulationParametersErrorCollector.getInstance()._reportPackageGenerationIntervalInvalid(o);
    }

    _reportPackageGenerationIntervalInvalid(o: SimulationParameters) {
        const msg: string = this._buildPackageGenerationIntervalInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyPackageGenerationIntervalInvalid(o, msg)
        })(msg));
    }

    _buildPackageGenerationIntervalInvalidMsg(o: SimulationParameters): string {
        return "PackageGenerationInterval attribute of SimulationParameters with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachinePowerMultipliersInvalid(o: SimulationParameters) {
        SimulationParametersErrorCollector.getInstance()._reportMachinePowerMultipliersInvalid(o);
    }

    _reportMachinePowerMultipliersInvalid(o: SimulationParameters) {
        const msg: string = this._buildMachinePowerMultipliersInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachinePowerMultipliersInvalid(o, msg)
        })(msg));
    }

    _buildMachinePowerMultipliersInvalidMsg(o: SimulationParameters): string {
        return "MachinePowerMultipliers attribute of SimulationParameters with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimulationParametersErrorCollector["__class"] = "ftdt.SimulationParametersErrorCollector";




import { SimulationParameters } from 'ftdt/SimulationParameters';


import { SimulationParametersErrorObserver } from 'ftdt/SimulationParametersErrorObserver';

