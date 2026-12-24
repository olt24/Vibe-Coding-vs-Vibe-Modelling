/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SuggestionErrorCollector {
    static instance: SuggestionErrorCollector = null;

    observers: IUMLPList<SuggestionErrorObserver>;

    public static init() {
        SuggestionErrorCollector.instance = new SuggestionErrorCollector();
    }

    public static initMe(errorCollector: SuggestionErrorCollector) {
        SuggestionErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SuggestionErrorCollector {
        if (SuggestionErrorCollector.instance == null){
            SuggestionErrorCollector.init();
        }
        return SuggestionErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SuggestionErrorObserver) {
        await SuggestionErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SuggestionErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SuggestionErrorObserver): Promise<boolean> {
        return await SuggestionErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SuggestionErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SuggestionErrorObserver): Promise<boolean> {
        return await SuggestionErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SuggestionErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportGoalInvalid(o: Suggestion) {
        SuggestionErrorCollector.getInstance()._reportGoalInvalid(o);
    }

    _reportGoalInvalid(o: Suggestion) {
        const msg: string = this._buildGoalInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyGoalInvalid(o, msg)
        })(msg));
    }

    _buildGoalInvalidMsg(o: Suggestion): string {
        return "Goal attribute of Suggestion with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSimulationDaysInvalid(o: Suggestion) {
        SuggestionErrorCollector.getInstance()._reportSimulationDaysInvalid(o);
    }

    _reportSimulationDaysInvalid(o: Suggestion) {
        const msg: string = this._buildSimulationDaysInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySimulationDaysInvalid(o, msg)
        })(msg));
    }

    _buildSimulationDaysInvalidMsg(o: Suggestion): string {
        return "SimulationDays attribute of Suggestion with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSimulationHoursInvalid(o: Suggestion) {
        SuggestionErrorCollector.getInstance()._reportSimulationHoursInvalid(o);
    }

    _reportSimulationHoursInvalid(o: Suggestion) {
        const msg: string = this._buildSimulationHoursInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySimulationHoursInvalid(o, msg)
        })(msg));
    }

    _buildSimulationHoursInvalidMsg(o: Suggestion): string {
        return "SimulationHours attribute of Suggestion with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSimulationMinutesInvalid(o: Suggestion) {
        SuggestionErrorCollector.getInstance()._reportSimulationMinutesInvalid(o);
    }

    _reportSimulationMinutesInvalid(o: Suggestion) {
        const msg: string = this._buildSimulationMinutesInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySimulationMinutesInvalid(o, msg)
        })(msg));
    }

    _buildSimulationMinutesInvalidMsg(o: Suggestion): string {
        return "SimulationMinutes attribute of Suggestion with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSpeedMultiplierInvalid(o: Suggestion) {
        SuggestionErrorCollector.getInstance()._reportSpeedMultiplierInvalid(o);
    }

    _reportSpeedMultiplierInvalid(o: Suggestion) {
        const msg: string = this._buildSpeedMultiplierInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySpeedMultiplierInvalid(o, msg)
        })(msg));
    }

    _buildSpeedMultiplierInvalidMsg(o: Suggestion): string {
        return "SpeedMultiplier attribute of Suggestion with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportPackageGenerationIntervalInvalid(o: Suggestion) {
        SuggestionErrorCollector.getInstance()._reportPackageGenerationIntervalInvalid(o);
    }

    _reportPackageGenerationIntervalInvalid(o: Suggestion) {
        const msg: string = this._buildPackageGenerationIntervalInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyPackageGenerationIntervalInvalid(o, msg)
        })(msg));
    }

    _buildPackageGenerationIntervalInvalidMsg(o: Suggestion): string {
        return "PackageGenerationInterval attribute of Suggestion with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachinePowerMultipliersInvalid(o: Suggestion) {
        SuggestionErrorCollector.getInstance()._reportMachinePowerMultipliersInvalid(o);
    }

    _reportMachinePowerMultipliersInvalid(o: Suggestion) {
        const msg: string = this._buildMachinePowerMultipliersInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachinePowerMultipliersInvalid(o, msg)
        })(msg));
    }

    _buildMachinePowerMultipliersInvalidMsg(o: Suggestion): string {
        return "MachinePowerMultipliers attribute of Suggestion with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRequestIdInvalid(o: Suggestion) {
        SuggestionErrorCollector.getInstance()._reportRequestIdInvalid(o);
    }

    _reportRequestIdInvalid(o: Suggestion) {
        const msg: string = this._buildRequestIdInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRequestIdInvalid(o, msg)
        })(msg));
    }

    _buildRequestIdInvalidMsg(o: Suggestion): string {
        return "RequestId attribute of Suggestion with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SuggestionErrorCollector["__class"] = "ftdt.SuggestionErrorCollector";




import { Suggestion } from 'ftdt/Suggestion';


import { SuggestionErrorObserver } from 'ftdt/SuggestionErrorObserver';

