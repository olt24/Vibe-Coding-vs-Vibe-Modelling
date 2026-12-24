/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimMachineResultErrorCollector {
    static instance: SimMachineResultErrorCollector = null;

    observers: IUMLPList<SimMachineResultErrorObserver>;

    public static init() {
        SimMachineResultErrorCollector.instance = new SimMachineResultErrorCollector();
    }

    public static initMe(errorCollector: SimMachineResultErrorCollector) {
        SimMachineResultErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimMachineResultErrorCollector {
        if (SimMachineResultErrorCollector.instance == null){
            SimMachineResultErrorCollector.init();
        }
        return SimMachineResultErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimMachineResultErrorObserver) {
        await SimMachineResultErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimMachineResultErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimMachineResultErrorObserver): Promise<boolean> {
        return await SimMachineResultErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimMachineResultErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimMachineResultErrorObserver): Promise<boolean> {
        return await SimMachineResultErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimMachineResultErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportSimMachineResultIdInvalid(o: SimMachineResult) {
        SimMachineResultErrorCollector.getInstance()._reportSimMachineResultIdInvalid(o);
    }

    _reportSimMachineResultIdInvalid(o: SimMachineResult) {
        const msg: string = this._buildSimMachineResultIdInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySimMachineResultIdInvalid(o, msg)
        })(msg));
    }

    _buildSimMachineResultIdInvalidMsg(o: SimMachineResult): string {
        return "SimMachineResultId attribute of SimMachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: SimMachineResult) {
        SimMachineResultErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: SimMachineResult) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: SimMachineResult): string {
        return "MachineName attribute of SimMachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportProcessedPackagesCountInvalid(o: SimMachineResult) {
        SimMachineResultErrorCollector.getInstance()._reportProcessedPackagesCountInvalid(o);
    }

    _reportProcessedPackagesCountInvalid(o: SimMachineResult) {
        const msg: string = this._buildProcessedPackagesCountInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyProcessedPackagesCountInvalid(o, msg)
        })(msg));
    }

    _buildProcessedPackagesCountInvalidMsg(o: SimMachineResult): string {
        return "ProcessedPackagesCount attribute of SimMachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportErrorCountInvalid(o: SimMachineResult) {
        SimMachineResultErrorCollector.getInstance()._reportErrorCountInvalid(o);
    }

    _reportErrorCountInvalid(o: SimMachineResult) {
        const msg: string = this._buildErrorCountInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyErrorCountInvalid(o, msg)
        })(msg));
    }

    _buildErrorCountInvalidMsg(o: SimMachineResult): string {
        return "ErrorCount attribute of SimMachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportDowntimeMsInvalid(o: SimMachineResult) {
        SimMachineResultErrorCollector.getInstance()._reportDowntimeMsInvalid(o);
    }

    _reportDowntimeMsInvalid(o: SimMachineResult) {
        const msg: string = this._buildDowntimeMsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDowntimeMsInvalid(o, msg)
        })(msg));
    }

    _buildDowntimeMsInvalidMsg(o: SimMachineResult): string {
        return "DowntimeMs attribute of SimMachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSimulatedDurationMsInvalid(o: SimMachineResult) {
        SimMachineResultErrorCollector.getInstance()._reportSimulatedDurationMsInvalid(o);
    }

    _reportSimulatedDurationMsInvalid(o: SimMachineResult) {
        const msg: string = this._buildSimulatedDurationMsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySimulatedDurationMsInvalid(o, msg)
        })(msg));
    }

    _buildSimulatedDurationMsInvalidMsg(o: SimMachineResult): string {
        return "SimulatedDurationMs attribute of SimMachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRealDurationMsInvalid(o: SimMachineResult) {
        SimMachineResultErrorCollector.getInstance()._reportRealDurationMsInvalid(o);
    }

    _reportRealDurationMsInvalid(o: SimMachineResult) {
        const msg: string = this._buildRealDurationMsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRealDurationMsInvalid(o, msg)
        })(msg));
    }

    _buildRealDurationMsInvalidMsg(o: SimMachineResult): string {
        return "RealDurationMs attribute of SimMachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportDurationInvalid(o: SimMachineResult) {
        SimMachineResultErrorCollector.getInstance()._reportDurationInvalid(o);
    }

    _reportDurationInvalid(o: SimMachineResult) {
        const msg: string = this._buildDurationInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDurationInvalid(o, msg)
        })(msg));
    }

    _buildDurationInvalidMsg(o: SimMachineResult): string {
        return "Duration attribute of SimMachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConsumptionInvalid(o: SimMachineResult) {
        SimMachineResultErrorCollector.getInstance()._reportConsumptionInvalid(o);
    }

    _reportConsumptionInvalid(o: SimMachineResult) {
        const msg: string = this._buildConsumptionInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConsumptionInvalid(o, msg)
        })(msg));
    }

    _buildConsumptionInvalidMsg(o: SimMachineResult): string {
        return "Consumption attribute of SimMachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportThroughputInvalid(o: SimMachineResult) {
        SimMachineResultErrorCollector.getInstance()._reportThroughputInvalid(o);
    }

    _reportThroughputInvalid(o: SimMachineResult) {
        const msg: string = this._buildThroughputInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyThroughputInvalid(o, msg)
        })(msg));
    }

    _buildThroughputInvalidMsg(o: SimMachineResult): string {
        return "Throughput attribute of SimMachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimMachineResultErrorCollector["__class"] = "dtps.SimMachineResultErrorCollector";




import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachineResultErrorObserver } from 'dtps/SimMachineResultErrorObserver';

