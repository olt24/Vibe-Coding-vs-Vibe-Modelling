/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MultiProcessingSnapshotErrorCollector {
    static instance: MultiProcessingSnapshotErrorCollector = null;

    observers: IUMLPList<MultiProcessingSnapshotErrorObserver>;

    public static init() {
        MultiProcessingSnapshotErrorCollector.instance = new MultiProcessingSnapshotErrorCollector();
    }

    public static initMe(errorCollector: MultiProcessingSnapshotErrorCollector) {
        MultiProcessingSnapshotErrorCollector.instance = errorCollector;
    }

    public static getInstance(): MultiProcessingSnapshotErrorCollector {
        if (MultiProcessingSnapshotErrorCollector.instance == null){
            MultiProcessingSnapshotErrorCollector.init();
        }
        return MultiProcessingSnapshotErrorCollector.instance;
    }

    public static async addErrorObserver(observer: MultiProcessingSnapshotErrorObserver) {
        await MultiProcessingSnapshotErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: MultiProcessingSnapshotErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: MultiProcessingSnapshotErrorObserver): Promise<boolean> {
        return await MultiProcessingSnapshotErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: MultiProcessingSnapshotErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: MultiProcessingSnapshotErrorObserver): Promise<boolean> {
        return await MultiProcessingSnapshotErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: MultiProcessingSnapshotErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportGripperPositionInvalid(o: MultiProcessingSnapshot) {
        MultiProcessingSnapshotErrorCollector.getInstance()._reportGripperPositionInvalid(o);
    }

    _reportGripperPositionInvalid(o: MultiProcessingSnapshot) {
        const msg: string = this._buildGripperPositionInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyGripperPositionInvalid(o, msg)
        })(msg));
    }

    _buildGripperPositionInvalidMsg(o: MultiProcessingSnapshot): string {
        return "GripperPosition attribute of MultiProcessingSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTurntablePosVacuumInvalid(o: MultiProcessingSnapshot) {
        MultiProcessingSnapshotErrorCollector.getInstance()._reportTurntablePosVacuumInvalid(o);
    }

    _reportTurntablePosVacuumInvalid(o: MultiProcessingSnapshot) {
        const msg: string = this._buildTurntablePosVacuumInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTurntablePosVacuumInvalid(o, msg)
        })(msg));
    }

    _buildTurntablePosVacuumInvalidMsg(o: MultiProcessingSnapshot): string {
        return "TurntablePosVacuum attribute of MultiProcessingSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTurntablePosBeltInvalid(o: MultiProcessingSnapshot) {
        MultiProcessingSnapshotErrorCollector.getInstance()._reportTurntablePosBeltInvalid(o);
    }

    _reportTurntablePosBeltInvalid(o: MultiProcessingSnapshot) {
        const msg: string = this._buildTurntablePosBeltInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTurntablePosBeltInvalid(o, msg)
        })(msg));
    }

    _buildTurntablePosBeltInvalidMsg(o: MultiProcessingSnapshot): string {
        return "TurntablePosBelt attribute of MultiProcessingSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTurntablePosSawInvalid(o: MultiProcessingSnapshot) {
        MultiProcessingSnapshotErrorCollector.getInstance()._reportTurntablePosSawInvalid(o);
    }

    _reportTurntablePosSawInvalid(o: MultiProcessingSnapshot) {
        const msg: string = this._buildTurntablePosSawInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTurntablePosSawInvalid(o, msg)
        })(msg));
    }

    _buildTurntablePosSawInvalidMsg(o: MultiProcessingSnapshot): string {
        return "TurntablePosSaw attribute of MultiProcessingSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSensOvenInvalid(o: MultiProcessingSnapshot) {
        MultiProcessingSnapshotErrorCollector.getInstance()._reportSensOvenInvalid(o);
    }

    _reportSensOvenInvalid(o: MultiProcessingSnapshot) {
        const msg: string = this._buildSensOvenInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySensOvenInvalid(o, msg)
        })(msg));
    }

    _buildSensOvenInvalidMsg(o: MultiProcessingSnapshot): string {
        return "SensOven attribute of MultiProcessingSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportOvenLightInvalid(o: MultiProcessingSnapshot) {
        MultiProcessingSnapshotErrorCollector.getInstance()._reportOvenLightInvalid(o);
    }

    _reportOvenLightInvalid(o: MultiProcessingSnapshot) {
        const msg: string = this._buildOvenLightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyOvenLightInvalid(o, msg)
        })(msg));
    }

    _buildOvenLightInvalidMsg(o: MultiProcessingSnapshot): string {
        return "OvenLight attribute of MultiProcessingSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCompressorOnInvalid(o: MultiProcessingSnapshot) {
        MultiProcessingSnapshotErrorCollector.getInstance()._reportCompressorOnInvalid(o);
    }

    _reportCompressorOnInvalid(o: MultiProcessingSnapshot) {
        const msg: string = this._buildCompressorOnInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCompressorOnInvalid(o, msg)
        })(msg));
    }

    _buildCompressorOnInvalidMsg(o: MultiProcessingSnapshot): string {
        return "CompressorOn attribute of MultiProcessingSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: MultiProcessingSnapshot) {
        MultiProcessingSnapshotErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: MultiProcessingSnapshot) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: MultiProcessingSnapshot): string {
        return "MachineName attribute of MultiProcessingSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: MultiProcessingSnapshot) {
        MultiProcessingSnapshotErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: MultiProcessingSnapshot) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: MultiProcessingSnapshot): string {
        return "State attribute of MultiProcessingSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: MultiProcessingSnapshot) {
        MultiProcessingSnapshotErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: MultiProcessingSnapshot) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: MultiProcessingSnapshot): string {
        return "Timestamp attribute of MultiProcessingSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
MultiProcessingSnapshotErrorCollector["__class"] = "ftdt.MultiProcessingSnapshotErrorCollector";




import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';


import { MultiProcessingSnapshotErrorObserver } from 'ftdt/MultiProcessingSnapshotErrorObserver';

