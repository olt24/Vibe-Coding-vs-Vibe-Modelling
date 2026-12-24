/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimulationServiceErrorCollector {
    static instance: SimulationServiceErrorCollector = null;

    observers: IUMLPList<SimulationServiceErrorObserver>;

    public static init() {
        SimulationServiceErrorCollector.instance = new SimulationServiceErrorCollector();
    }

    public static initMe(errorCollector: SimulationServiceErrorCollector) {
        SimulationServiceErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimulationServiceErrorCollector {
        if (SimulationServiceErrorCollector.instance == null){
            SimulationServiceErrorCollector.init();
        }
        return SimulationServiceErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimulationServiceErrorObserver) {
        await SimulationServiceErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimulationServiceErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimulationServiceErrorObserver): Promise<boolean> {
        return await SimulationServiceErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimulationServiceErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimulationServiceErrorObserver): Promise<boolean> {
        return await SimulationServiceErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimulationServiceErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportRunActiveInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportRunActiveInvalid(o);
    }

    _reportRunActiveInvalid(o: SimulationService) {
        const msg: string = this._buildRunActiveInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRunActiveInvalid(o, msg)
        })(msg));
    }

    _buildRunActiveInvalidMsg(o: SimulationService): string {
        return "RunActive attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActiveRunIdInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportActiveRunIdInvalid(o);
    }

    _reportActiveRunIdInvalid(o: SimulationService) {
        const msg: string = this._buildActiveRunIdInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActiveRunIdInvalid(o, msg)
        })(msg));
    }

    _buildActiveRunIdInvalidMsg(o: SimulationService): string {
        return "ActiveRunId attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStatusMessageInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportStatusMessageInvalid(o);
    }

    _reportStatusMessageInvalid(o: SimulationService) {
        const msg: string = this._buildStatusMessageInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStatusMessageInvalid(o, msg)
        })(msg));
    }

    _buildStatusMessageInvalidMsg(o: SimulationService): string {
        return "StatusMessage attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportElapsedSimSecondsInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportElapsedSimSecondsInvalid(o);
    }

    _reportElapsedSimSecondsInvalid(o: SimulationService) {
        const msg: string = this._buildElapsedSimSecondsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyElapsedSimSecondsInvalid(o, msg)
        })(msg));
    }

    _buildElapsedSimSecondsInvalidMsg(o: SimulationService): string {
        return "ElapsedSimSeconds attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTotalSimSecondsInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportTotalSimSecondsInvalid(o);
    }

    _reportTotalSimSecondsInvalid(o: SimulationService) {
        const msg: string = this._buildTotalSimSecondsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTotalSimSecondsInvalid(o, msg)
        })(msg));
    }

    _buildTotalSimSecondsInvalidMsg(o: SimulationService): string {
        return "TotalSimSeconds attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportExpectedPackagesInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportExpectedPackagesInvalid(o);
    }

    _reportExpectedPackagesInvalid(o: SimulationService) {
        const msg: string = this._buildExpectedPackagesInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyExpectedPackagesInvalid(o, msg)
        })(msg));
    }

    _buildExpectedPackagesInvalidMsg(o: SimulationService): string {
        return "ExpectedPackages attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportGeneratedPackagesInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportGeneratedPackagesInvalid(o);
    }

    _reportGeneratedPackagesInvalid(o: SimulationService) {
        const msg: string = this._buildGeneratedPackagesInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyGeneratedPackagesInvalid(o, msg)
        })(msg));
    }

    _buildGeneratedPackagesInvalidMsg(o: SimulationService): string {
        return "GeneratedPackages attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCompletedPackagesInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportCompletedPackagesInvalid(o);
    }

    _reportCompletedPackagesInvalid(o: SimulationService) {
        const msg: string = this._buildCompletedPackagesInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCompletedPackagesInvalid(o, msg)
        })(msg));
    }

    _buildCompletedPackagesInvalidMsg(o: SimulationService): string {
        return "CompletedPackages attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportOverheatingEventsInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportOverheatingEventsInvalid(o);
    }

    _reportOverheatingEventsInvalid(o: SimulationService) {
        const msg: string = this._buildOverheatingEventsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyOverheatingEventsInvalid(o, msg)
        })(msg));
    }

    _buildOverheatingEventsInvalidMsg(o: SimulationService): string {
        return "OverheatingEvents attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportPackagesRedInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportPackagesRedInvalid(o);
    }

    _reportPackagesRedInvalid(o: SimulationService) {
        const msg: string = this._buildPackagesRedInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyPackagesRedInvalid(o, msg)
        })(msg));
    }

    _buildPackagesRedInvalidMsg(o: SimulationService): string {
        return "PackagesRed attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportPackagesBlueInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportPackagesBlueInvalid(o);
    }

    _reportPackagesBlueInvalid(o: SimulationService) {
        const msg: string = this._buildPackagesBlueInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyPackagesBlueInvalid(o, msg)
        })(msg));
    }

    _buildPackagesBlueInvalidMsg(o: SimulationService): string {
        return "PackagesBlue attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportPackagesWhiteInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportPackagesWhiteInvalid(o);
    }

    _reportPackagesWhiteInvalid(o: SimulationService) {
        const msg: string = this._buildPackagesWhiteInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyPackagesWhiteInvalid(o, msg)
        })(msg));
    }

    _buildPackagesWhiteInvalidMsg(o: SimulationService): string {
        return "PackagesWhite attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportAverageLeadTimeSecondsInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportAverageLeadTimeSecondsInvalid(o);
    }

    _reportAverageLeadTimeSecondsInvalid(o: SimulationService) {
        const msg: string = this._buildAverageLeadTimeSecondsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyAverageLeadTimeSecondsInvalid(o, msg)
        })(msg));
    }

    _buildAverageLeadTimeSecondsInvalidMsg(o: SimulationService): string {
        return "AverageLeadTimeSeconds attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRealThroughputInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportRealThroughputInvalid(o);
    }

    _reportRealThroughputInvalid(o: SimulationService) {
        const msg: string = this._buildRealThroughputInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRealThroughputInvalid(o, msg)
        })(msg));
    }

    _buildRealThroughputInvalidMsg(o: SimulationService): string {
        return "RealThroughput attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportLastEndedRunIdInvalid(o: SimulationService) {
        SimulationServiceErrorCollector.getInstance()._reportLastEndedRunIdInvalid(o);
    }

    _reportLastEndedRunIdInvalid(o: SimulationService) {
        const msg: string = this._buildLastEndedRunIdInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLastEndedRunIdInvalid(o, msg)
        })(msg));
    }

    _buildLastEndedRunIdInvalidMsg(o: SimulationService): string {
        return "LastEndedRunId attribute of SimulationService with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimulationServiceErrorCollector["__class"] = "ftdt.SimulationServiceErrorCollector";




import { SimulationService } from 'ftdt/SimulationService';


import { SimulationServiceErrorObserver } from 'ftdt/SimulationServiceErrorObserver';

