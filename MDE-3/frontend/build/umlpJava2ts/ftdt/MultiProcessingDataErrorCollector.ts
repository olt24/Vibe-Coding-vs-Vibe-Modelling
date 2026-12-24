/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MultiProcessingDataErrorCollector {
    static instance: MultiProcessingDataErrorCollector = null;

    observers: IUMLPList<MultiProcessingDataErrorObserver>;

    public static init() {
        MultiProcessingDataErrorCollector.instance = new MultiProcessingDataErrorCollector();
    }

    public static initMe(errorCollector: MultiProcessingDataErrorCollector) {
        MultiProcessingDataErrorCollector.instance = errorCollector;
    }

    public static getInstance(): MultiProcessingDataErrorCollector {
        if (MultiProcessingDataErrorCollector.instance == null){
            MultiProcessingDataErrorCollector.init();
        }
        return MultiProcessingDataErrorCollector.instance;
    }

    public static async addErrorObserver(observer: MultiProcessingDataErrorObserver) {
        await MultiProcessingDataErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: MultiProcessingDataErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: MultiProcessingDataErrorObserver): Promise<boolean> {
        return await MultiProcessingDataErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: MultiProcessingDataErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: MultiProcessingDataErrorObserver): Promise<boolean> {
        return await MultiProcessingDataErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: MultiProcessingDataErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportGripperPositionInvalid(o: MultiProcessingData) {
        MultiProcessingDataErrorCollector.getInstance()._reportGripperPositionInvalid(o);
    }

    _reportGripperPositionInvalid(o: MultiProcessingData) {
        const msg: string = this._buildGripperPositionInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyGripperPositionInvalid(o, msg)
        })(msg));
    }

    _buildGripperPositionInvalidMsg(o: MultiProcessingData): string {
        return "GripperPosition attribute of MultiProcessingData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTurntablePosVacuumInvalid(o: MultiProcessingData) {
        MultiProcessingDataErrorCollector.getInstance()._reportTurntablePosVacuumInvalid(o);
    }

    _reportTurntablePosVacuumInvalid(o: MultiProcessingData) {
        const msg: string = this._buildTurntablePosVacuumInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTurntablePosVacuumInvalid(o, msg)
        })(msg));
    }

    _buildTurntablePosVacuumInvalidMsg(o: MultiProcessingData): string {
        return "TurntablePosVacuum attribute of MultiProcessingData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTurntablePosBeltInvalid(o: MultiProcessingData) {
        MultiProcessingDataErrorCollector.getInstance()._reportTurntablePosBeltInvalid(o);
    }

    _reportTurntablePosBeltInvalid(o: MultiProcessingData) {
        const msg: string = this._buildTurntablePosBeltInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTurntablePosBeltInvalid(o, msg)
        })(msg));
    }

    _buildTurntablePosBeltInvalidMsg(o: MultiProcessingData): string {
        return "TurntablePosBelt attribute of MultiProcessingData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTurntablePosSawInvalid(o: MultiProcessingData) {
        MultiProcessingDataErrorCollector.getInstance()._reportTurntablePosSawInvalid(o);
    }

    _reportTurntablePosSawInvalid(o: MultiProcessingData) {
        const msg: string = this._buildTurntablePosSawInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTurntablePosSawInvalid(o, msg)
        })(msg));
    }

    _buildTurntablePosSawInvalidMsg(o: MultiProcessingData): string {
        return "TurntablePosSaw attribute of MultiProcessingData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSensOvenInvalid(o: MultiProcessingData) {
        MultiProcessingDataErrorCollector.getInstance()._reportSensOvenInvalid(o);
    }

    _reportSensOvenInvalid(o: MultiProcessingData) {
        const msg: string = this._buildSensOvenInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySensOvenInvalid(o, msg)
        })(msg));
    }

    _buildSensOvenInvalidMsg(o: MultiProcessingData): string {
        return "SensOven attribute of MultiProcessingData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportOvenLightInvalid(o: MultiProcessingData) {
        MultiProcessingDataErrorCollector.getInstance()._reportOvenLightInvalid(o);
    }

    _reportOvenLightInvalid(o: MultiProcessingData) {
        const msg: string = this._buildOvenLightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyOvenLightInvalid(o, msg)
        })(msg));
    }

    _buildOvenLightInvalidMsg(o: MultiProcessingData): string {
        return "OvenLight attribute of MultiProcessingData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCompressorOnInvalid(o: MultiProcessingData) {
        MultiProcessingDataErrorCollector.getInstance()._reportCompressorOnInvalid(o);
    }

    _reportCompressorOnInvalid(o: MultiProcessingData) {
        const msg: string = this._buildCompressorOnInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCompressorOnInvalid(o, msg)
        })(msg));
    }

    _buildCompressorOnInvalidMsg(o: MultiProcessingData): string {
        return "CompressorOn attribute of MultiProcessingData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: MultiProcessingData) {
        MultiProcessingDataErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: MultiProcessingData) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: MultiProcessingData): string {
        return "MachineName attribute of MultiProcessingData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: MultiProcessingData) {
        MultiProcessingDataErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: MultiProcessingData) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: MultiProcessingData): string {
        return "State attribute of MultiProcessingData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: MultiProcessingData) {
        MultiProcessingDataErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: MultiProcessingData) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: MultiProcessingData): string {
        return "Timestamp attribute of MultiProcessingData with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
MultiProcessingDataErrorCollector["__class"] = "ftdt.MultiProcessingDataErrorCollector";




import { MultiProcessingData } from 'ftdt/MultiProcessingData';


import { MultiProcessingDataErrorObserver } from 'ftdt/MultiProcessingDataErrorObserver';

