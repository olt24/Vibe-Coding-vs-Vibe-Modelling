/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimulationErrorCollector {
    static instance: SimulationErrorCollector = null;

    observers: IUMLPList<SimulationErrorObserver>;

    public static init() {
        SimulationErrorCollector.instance = new SimulationErrorCollector();
    }

    public static initMe(errorCollector: SimulationErrorCollector) {
        SimulationErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimulationErrorCollector {
        if (SimulationErrorCollector.instance == null){
            SimulationErrorCollector.init();
        }
        return SimulationErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimulationErrorObserver) {
        await SimulationErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimulationErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimulationErrorObserver): Promise<boolean> {
        return await SimulationErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimulationErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimulationErrorObserver): Promise<boolean> {
        return await SimulationErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimulationErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportSimulationIdInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportSimulationIdInvalid(o);
    }

    _reportSimulationIdInvalid(o: Simulation) {
        const msg: string = this._buildSimulationIdInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySimulationIdInvalid(o, msg)
        })(msg));
    }

    _buildSimulationIdInvalidMsg(o: Simulation): string {
        return "SimulationId attribute of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportNameInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: Simulation) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: Simulation): string {
        return "Name attribute of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: Simulation) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: Simulation): string {
        return "State attribute of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportFailureReasonInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportFailureReasonInvalid(o);
    }

    _reportFailureReasonInvalid(o: Simulation) {
        const msg: string = this._buildFailureReasonInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyFailureReasonInvalid(o, msg)
        })(msg));
    }

    _buildFailureReasonInvalidMsg(o: Simulation): string {
        return "FailureReason attribute of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportFullSimulationInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportFullSimulationInvalid(o);
    }

    _reportFullSimulationInvalid(o: Simulation) {
        const msg: string = this._buildFullSimulationInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyFullSimulationInvalid(o, msg)
        })(msg));
    }

    _buildFullSimulationInvalidMsg(o: Simulation): string {
        return "FullSimulation attribute of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineKeysInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportMachineKeysInvalid(o);
    }

    _reportMachineKeysInvalid(o: Simulation) {
        const msg: string = this._buildMachineKeysInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineKeysInvalid(o, msg)
        })(msg));
    }

    _buildMachineKeysInvalidMsg(o: Simulation): string {
        return "MachineKeys attribute of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStartTimeInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportStartTimeInvalid(o);
    }

    _reportStartTimeInvalid(o: Simulation) {
        const msg: string = this._buildStartTimeInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStartTimeInvalid(o, msg)
        })(msg));
    }

    _buildStartTimeInvalidMsg(o: Simulation): string {
        return "StartTime attribute of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportDurationInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportDurationInvalid(o);
    }

    _reportDurationInvalid(o: Simulation) {
        const msg: string = this._buildDurationInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDurationInvalid(o, msg)
        })(msg));
    }

    _buildDurationInvalidMsg(o: Simulation): string {
        return "Duration attribute of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTotalConsumptionInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportTotalConsumptionInvalid(o);
    }

    _reportTotalConsumptionInvalid(o: Simulation) {
        const msg: string = this._buildTotalConsumptionInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTotalConsumptionInvalid(o, msg)
        })(msg));
    }

    _buildTotalConsumptionInvalidMsg(o: Simulation): string {
        return "TotalConsumption attribute of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportAvgConsumptionInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportAvgConsumptionInvalid(o);
    }

    _reportAvgConsumptionInvalid(o: Simulation) {
        const msg: string = this._buildAvgConsumptionInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyAvgConsumptionInvalid(o, msg)
        })(msg));
    }

    _buildAvgConsumptionInvalidMsg(o: Simulation): string {
        return "AvgConsumption attribute of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCountMachinesInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportCountMachinesInvalid(o);
    }

    _reportCountMachinesInvalid(o: Simulation) {
        const msg: string = this._buildCountMachinesInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCountMachinesInvalid(o, msg)
        })(msg));
    }

    _buildCountMachinesInvalidMsg(o: Simulation): string {
        return "CountMachines attribute of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConfigInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportConfigInvalid(o);
    }

    _reportConfigInvalid(o: Simulation) {
        const msg: string = this._buildConfigInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConfigInvalid(o, msg)
        })(msg));
    }

    _buildConfigInvalidMsg(o: Simulation): string {
        return "Config association of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSlotsInvalid(o: Simulation) {
        SimulationErrorCollector.getInstance()._reportSlotsInvalid(o);
    }

    _reportSlotsInvalid(o: Simulation) {
        const msg: string = this._buildSlotsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySlotsInvalid(o, msg)
        })(msg));
    }

    _buildSlotsInvalidMsg(o: Simulation): string {
        return "Slots association of Simulation with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimulationErrorCollector["__class"] = "dtps.SimulationErrorCollector";




import { Simulation } from 'dtps/Simulation';


import { SimulationErrorObserver } from 'dtps/SimulationErrorObserver';

