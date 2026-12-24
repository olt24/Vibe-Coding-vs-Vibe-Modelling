/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MultiProcessingTwinErrorCollector {
    static instance: MultiProcessingTwinErrorCollector = null;

    observers: IUMLPList<MultiProcessingTwinErrorObserver>;

    public static init() {
        MultiProcessingTwinErrorCollector.instance = new MultiProcessingTwinErrorCollector();
    }

    public static initMe(errorCollector: MultiProcessingTwinErrorCollector) {
        MultiProcessingTwinErrorCollector.instance = errorCollector;
    }

    public static getInstance(): MultiProcessingTwinErrorCollector {
        if (MultiProcessingTwinErrorCollector.instance == null){
            MultiProcessingTwinErrorCollector.init();
        }
        return MultiProcessingTwinErrorCollector.instance;
    }

    public static async addErrorObserver(observer: MultiProcessingTwinErrorObserver) {
        await MultiProcessingTwinErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: MultiProcessingTwinErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: MultiProcessingTwinErrorObserver): Promise<boolean> {
        return await MultiProcessingTwinErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: MultiProcessingTwinErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: MultiProcessingTwinErrorObserver): Promise<boolean> {
        return await MultiProcessingTwinErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: MultiProcessingTwinErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportGripperPositionInvalid(o: MultiProcessingTwin) {
        MultiProcessingTwinErrorCollector.getInstance()._reportGripperPositionInvalid(o);
    }

    _reportGripperPositionInvalid(o: MultiProcessingTwin) {
        const msg: string = this._buildGripperPositionInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyGripperPositionInvalid(o, msg)
        })(msg));
    }

    _buildGripperPositionInvalidMsg(o: MultiProcessingTwin): string {
        return "GripperPosition attribute of MultiProcessingTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTurntablePosVacuumInvalid(o: MultiProcessingTwin) {
        MultiProcessingTwinErrorCollector.getInstance()._reportTurntablePosVacuumInvalid(o);
    }

    _reportTurntablePosVacuumInvalid(o: MultiProcessingTwin) {
        const msg: string = this._buildTurntablePosVacuumInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTurntablePosVacuumInvalid(o, msg)
        })(msg));
    }

    _buildTurntablePosVacuumInvalidMsg(o: MultiProcessingTwin): string {
        return "TurntablePosVacuum attribute of MultiProcessingTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTurntablePosBeltInvalid(o: MultiProcessingTwin) {
        MultiProcessingTwinErrorCollector.getInstance()._reportTurntablePosBeltInvalid(o);
    }

    _reportTurntablePosBeltInvalid(o: MultiProcessingTwin) {
        const msg: string = this._buildTurntablePosBeltInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTurntablePosBeltInvalid(o, msg)
        })(msg));
    }

    _buildTurntablePosBeltInvalidMsg(o: MultiProcessingTwin): string {
        return "TurntablePosBelt attribute of MultiProcessingTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTurntablePosSawInvalid(o: MultiProcessingTwin) {
        MultiProcessingTwinErrorCollector.getInstance()._reportTurntablePosSawInvalid(o);
    }

    _reportTurntablePosSawInvalid(o: MultiProcessingTwin) {
        const msg: string = this._buildTurntablePosSawInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTurntablePosSawInvalid(o, msg)
        })(msg));
    }

    _buildTurntablePosSawInvalidMsg(o: MultiProcessingTwin): string {
        return "TurntablePosSaw attribute of MultiProcessingTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSensOvenInvalid(o: MultiProcessingTwin) {
        MultiProcessingTwinErrorCollector.getInstance()._reportSensOvenInvalid(o);
    }

    _reportSensOvenInvalid(o: MultiProcessingTwin) {
        const msg: string = this._buildSensOvenInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySensOvenInvalid(o, msg)
        })(msg));
    }

    _buildSensOvenInvalidMsg(o: MultiProcessingTwin): string {
        return "SensOven attribute of MultiProcessingTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportOvenLightInvalid(o: MultiProcessingTwin) {
        MultiProcessingTwinErrorCollector.getInstance()._reportOvenLightInvalid(o);
    }

    _reportOvenLightInvalid(o: MultiProcessingTwin) {
        const msg: string = this._buildOvenLightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyOvenLightInvalid(o, msg)
        })(msg));
    }

    _buildOvenLightInvalidMsg(o: MultiProcessingTwin): string {
        return "OvenLight attribute of MultiProcessingTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCompressorOnInvalid(o: MultiProcessingTwin) {
        MultiProcessingTwinErrorCollector.getInstance()._reportCompressorOnInvalid(o);
    }

    _reportCompressorOnInvalid(o: MultiProcessingTwin) {
        const msg: string = this._buildCompressorOnInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCompressorOnInvalid(o, msg)
        })(msg));
    }

    _buildCompressorOnInvalidMsg(o: MultiProcessingTwin): string {
        return "CompressorOn attribute of MultiProcessingTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: MultiProcessingTwin) {
        MultiProcessingTwinErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: MultiProcessingTwin) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: MultiProcessingTwin): string {
        return "MachineName attribute of MultiProcessingTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: MultiProcessingTwin) {
        MultiProcessingTwinErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: MultiProcessingTwin) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: MultiProcessingTwin): string {
        return "State attribute of MultiProcessingTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: MultiProcessingTwin) {
        MultiProcessingTwinErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: MultiProcessingTwin) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: MultiProcessingTwin): string {
        return "Timestamp attribute of MultiProcessingTwin with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
MultiProcessingTwinErrorCollector["__class"] = "ftdt.MultiProcessingTwinErrorCollector";




import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';


import { MultiProcessingTwinErrorObserver } from 'ftdt/MultiProcessingTwinErrorObserver';

