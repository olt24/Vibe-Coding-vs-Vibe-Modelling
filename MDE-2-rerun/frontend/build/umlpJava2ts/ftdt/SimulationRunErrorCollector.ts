/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimulationRunErrorCollector {
    static instance: SimulationRunErrorCollector = null;

    observers: IUMLPList<SimulationRunErrorObserver>;

    public static init() {
        SimulationRunErrorCollector.instance = new SimulationRunErrorCollector();
    }

    public static initMe(errorCollector: SimulationRunErrorCollector) {
        SimulationRunErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimulationRunErrorCollector {
        if (SimulationRunErrorCollector.instance == null){
            SimulationRunErrorCollector.init();
        }
        return SimulationRunErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimulationRunErrorObserver) {
        await SimulationRunErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimulationRunErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimulationRunErrorObserver): Promise<boolean> {
        return await SimulationRunErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimulationRunErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimulationRunErrorObserver): Promise<boolean> {
        return await SimulationRunErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimulationRunErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportNameInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: SimulationRun) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: SimulationRun): string {
        return "Name attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimeCreatedInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportTimeCreatedInvalid(o);
    }

    _reportTimeCreatedInvalid(o: SimulationRun) {
        const msg: string = this._buildTimeCreatedInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimeCreatedInvalid(o, msg)
        })(msg));
    }

    _buildTimeCreatedInvalidMsg(o: SimulationRun): string {
        return "TimeCreated attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimeEndedInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportTimeEndedInvalid(o);
    }

    _reportTimeEndedInvalid(o: SimulationRun) {
        const msg: string = this._buildTimeEndedInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimeEndedInvalid(o, msg)
        })(msg));
    }

    _buildTimeEndedInvalidMsg(o: SimulationRun): string {
        return "TimeEnded attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportDurationInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportDurationInvalid(o);
    }

    _reportDurationInvalid(o: SimulationRun) {
        const msg: string = this._buildDurationInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDurationInvalid(o, msg)
        })(msg));
    }

    _buildDurationInvalidMsg(o: SimulationRun): string {
        return "Duration attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportVectorGInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportVectorGInvalid(o);
    }

    _reportVectorGInvalid(o: SimulationRun) {
        const msg: string = this._buildVectorGInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyVectorGInvalid(o, msg)
        })(msg));
    }

    _buildVectorGInvalidMsg(o: SimulationRun): string {
        return "VectorG attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportVectorMSortingLine01Invalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportVectorMSortingLine01Invalid(o);
    }

    _reportVectorMSortingLine01Invalid(o: SimulationRun) {
        const msg: string = this._buildVectorMSortingLine01InvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyVectorMSortingLine01Invalid(o, msg)
        })(msg));
    }

    _buildVectorMSortingLine01InvalidMsg(o: SimulationRun): string {
        return "VectorMSortingLine01 attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportVectorMVacuumGripper02Invalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportVectorMVacuumGripper02Invalid(o);
    }

    _reportVectorMVacuumGripper02Invalid(o: SimulationRun) {
        const msg: string = this._buildVectorMVacuumGripper02InvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyVectorMVacuumGripper02Invalid(o, msg)
        })(msg));
    }

    _buildVectorMVacuumGripper02InvalidMsg(o: SimulationRun): string {
        return "VectorMVacuumGripper02 attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportVectorMConveyorBelt01Invalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportVectorMConveyorBelt01Invalid(o);
    }

    _reportVectorMConveyorBelt01Invalid(o: SimulationRun) {
        const msg: string = this._buildVectorMConveyorBelt01InvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyVectorMConveyorBelt01Invalid(o, msg)
        })(msg));
    }

    _buildVectorMConveyorBelt01InvalidMsg(o: SimulationRun): string {
        return "VectorMConveyorBelt01 attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportVectorMVacuumGripper01Invalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportVectorMVacuumGripper01Invalid(o);
    }

    _reportVectorMVacuumGripper01Invalid(o: SimulationRun) {
        const msg: string = this._buildVectorMVacuumGripper01InvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyVectorMVacuumGripper01Invalid(o, msg)
        })(msg));
    }

    _buildVectorMVacuumGripper01InvalidMsg(o: SimulationRun): string {
        return "VectorMVacuumGripper01 attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportVectorMMultiProcessing01Invalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportVectorMMultiProcessing01Invalid(o);
    }

    _reportVectorMMultiProcessing01Invalid(o: SimulationRun) {
        const msg: string = this._buildVectorMMultiProcessing01InvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyVectorMMultiProcessing01Invalid(o, msg)
        })(msg));
    }

    _buildVectorMMultiProcessing01InvalidMsg(o: SimulationRun): string {
        return "VectorMMultiProcessing01 attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportVectorMHighBay01Invalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportVectorMHighBay01Invalid(o);
    }

    _reportVectorMHighBay01Invalid(o: SimulationRun) {
        const msg: string = this._buildVectorMHighBay01InvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyVectorMHighBay01Invalid(o, msg)
        })(msg));
    }

    _buildVectorMHighBay01InvalidMsg(o: SimulationRun): string {
        return "VectorMHighBay01 attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportExpectedPackagesInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportExpectedPackagesInvalid(o);
    }

    _reportExpectedPackagesInvalid(o: SimulationRun) {
        const msg: string = this._buildExpectedPackagesInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyExpectedPackagesInvalid(o, msg)
        })(msg));
    }

    _buildExpectedPackagesInvalidMsg(o: SimulationRun): string {
        return "ExpectedPackages attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportGeneratedPackagesInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportGeneratedPackagesInvalid(o);
    }

    _reportGeneratedPackagesInvalid(o: SimulationRun) {
        const msg: string = this._buildGeneratedPackagesInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyGeneratedPackagesInvalid(o, msg)
        })(msg));
    }

    _buildGeneratedPackagesInvalidMsg(o: SimulationRun): string {
        return "GeneratedPackages attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportEstimatedThroughputInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportEstimatedThroughputInvalid(o);
    }

    _reportEstimatedThroughputInvalid(o: SimulationRun) {
        const msg: string = this._buildEstimatedThroughputInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyEstimatedThroughputInvalid(o, msg)
        })(msg));
    }

    _buildEstimatedThroughputInvalidMsg(o: SimulationRun): string {
        return "EstimatedThroughput attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRealThroughputInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportRealThroughputInvalid(o);
    }

    _reportRealThroughputInvalid(o: SimulationRun) {
        const msg: string = this._buildRealThroughputInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRealThroughputInvalid(o, msg)
        })(msg));
    }

    _buildRealThroughputInvalidMsg(o: SimulationRun): string {
        return "RealThroughput attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportEstimatedTimePerPackageInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportEstimatedTimePerPackageInvalid(o);
    }

    _reportEstimatedTimePerPackageInvalid(o: SimulationRun) {
        const msg: string = this._buildEstimatedTimePerPackageInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyEstimatedTimePerPackageInvalid(o, msg)
        })(msg));
    }

    _buildEstimatedTimePerPackageInvalidMsg(o: SimulationRun): string {
        return "EstimatedTimePerPackage attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRealTimePerPackageInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportRealTimePerPackageInvalid(o);
    }

    _reportRealTimePerPackageInvalid(o: SimulationRun) {
        const msg: string = this._buildRealTimePerPackageInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRealTimePerPackageInvalid(o, msg)
        })(msg));
    }

    _buildRealTimePerPackageInvalidMsg(o: SimulationRun): string {
        return "RealTimePerPackage attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportPackagesPerHourInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportPackagesPerHourInvalid(o);
    }

    _reportPackagesPerHourInvalid(o: SimulationRun) {
        const msg: string = this._buildPackagesPerHourInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyPackagesPerHourInvalid(o, msg)
        })(msg));
    }

    _buildPackagesPerHourInvalidMsg(o: SimulationRun): string {
        return "PackagesPerHour attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTotalEnergyInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportTotalEnergyInvalid(o);
    }

    _reportTotalEnergyInvalid(o: SimulationRun) {
        const msg: string = this._buildTotalEnergyInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTotalEnergyInvalid(o, msg)
        })(msg));
    }

    _buildTotalEnergyInvalidMsg(o: SimulationRun): string {
        return "TotalEnergy attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportEnergySeriesInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportEnergySeriesInvalid(o);
    }

    _reportEnergySeriesInvalid(o: SimulationRun) {
        const msg: string = this._buildEnergySeriesInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyEnergySeriesInvalid(o, msg)
        })(msg));
    }

    _buildEnergySeriesInvalidMsg(o: SimulationRun): string {
        return "EnergySeries attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportEnergySeriesMinutesInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportEnergySeriesMinutesInvalid(o);
    }

    _reportEnergySeriesMinutesInvalid(o: SimulationRun) {
        const msg: string = this._buildEnergySeriesMinutesInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyEnergySeriesMinutesInvalid(o, msg)
        })(msg));
    }

    _buildEnergySeriesMinutesInvalidMsg(o: SimulationRun): string {
        return "EnergySeriesMinutes attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRunningInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportRunningInvalid(o);
    }

    _reportRunningInvalid(o: SimulationRun) {
        const msg: string = this._buildRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRunningInvalid(o, msg)
        })(msg));
    }

    _buildRunningInvalidMsg(o: SimulationRun): string {
        return "Running attribute of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportParamsInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportParamsInvalid(o);
    }

    _reportParamsInvalid(o: SimulationRun) {
        const msg: string = this._buildParamsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyParamsInvalid(o, msg)
        })(msg));
    }

    _buildParamsInvalidMsg(o: SimulationRun): string {
        return "Params association of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportResultsInvalid(o: SimulationRun) {
        SimulationRunErrorCollector.getInstance()._reportResultsInvalid(o);
    }

    _reportResultsInvalid(o: SimulationRun) {
        const msg: string = this._buildResultsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyResultsInvalid(o, msg)
        })(msg));
    }

    _buildResultsInvalidMsg(o: SimulationRun): string {
        return "Results association of SimulationRun with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimulationRunErrorCollector["__class"] = "ftdt.SimulationRunErrorCollector";




import { SimulationRun } from 'ftdt/SimulationRun';


import { SimulationRunErrorObserver } from 'ftdt/SimulationRunErrorObserver';

