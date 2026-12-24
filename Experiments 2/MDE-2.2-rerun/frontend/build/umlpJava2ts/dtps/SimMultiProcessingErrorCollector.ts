/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimMultiProcessingErrorCollector {
    static instance: SimMultiProcessingErrorCollector = null;

    observers: IUMLPList<SimMultiProcessingErrorObserver>;

    public static init() {
        SimMultiProcessingErrorCollector.instance = new SimMultiProcessingErrorCollector();
    }

    public static initMe(errorCollector: SimMultiProcessingErrorCollector) {
        SimMultiProcessingErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimMultiProcessingErrorCollector {
        if (SimMultiProcessingErrorCollector.instance == null){
            SimMultiProcessingErrorCollector.init();
        }
        return SimMultiProcessingErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimMultiProcessingErrorObserver) {
        await SimMultiProcessingErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimMultiProcessingErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimMultiProcessingErrorObserver): Promise<boolean> {
        return await SimMultiProcessingErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimMultiProcessingErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimMultiProcessingErrorObserver): Promise<boolean> {
        return await SimMultiProcessingErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimMultiProcessingErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportOvenLightInvalid(o: SimMultiProcessing) {
        SimMultiProcessingErrorCollector.getInstance()._reportOvenLightInvalid(o);
    }

    _reportOvenLightInvalid(o: SimMultiProcessing) {
        const msg: string = this._buildOvenLightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyOvenLightInvalid(o, msg)
        })(msg));
    }

    _buildOvenLightInvalidMsg(o: SimMultiProcessing): string {
        return "OvenLight attribute of SimMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportItemInOvenInvalid(o: SimMultiProcessing) {
        SimMultiProcessingErrorCollector.getInstance()._reportItemInOvenInvalid(o);
    }

    _reportItemInOvenInvalid(o: SimMultiProcessing) {
        const msg: string = this._buildItemInOvenInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyItemInOvenInvalid(o, msg)
        })(msg));
    }

    _buildItemInOvenInvalidMsg(o: SimMultiProcessing): string {
        return "ItemInOven attribute of SimMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSawRunningInvalid(o: SimMultiProcessing) {
        SimMultiProcessingErrorCollector.getInstance()._reportSawRunningInvalid(o);
    }

    _reportSawRunningInvalid(o: SimMultiProcessing) {
        const msg: string = this._buildSawRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySawRunningInvalid(o, msg)
        })(msg));
    }

    _buildSawRunningInvalidMsg(o: SimMultiProcessing): string {
        return "SawRunning attribute of SimMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTurntablePositionInvalid(o: SimMultiProcessing) {
        SimMultiProcessingErrorCollector.getInstance()._reportTurntablePositionInvalid(o);
    }

    _reportTurntablePositionInvalid(o: SimMultiProcessing) {
        const msg: string = this._buildTurntablePositionInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTurntablePositionInvalid(o, msg)
        })(msg));
    }

    _buildTurntablePositionInvalidMsg(o: SimMultiProcessing): string {
        return "TurntablePosition attribute of SimMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportNameInvalid(o: SimMultiProcessing) {
        SimMultiProcessingErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: SimMultiProcessing) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: SimMultiProcessing): string {
        return "Name attribute of SimMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCurrentStateInvalid(o: SimMultiProcessing) {
        SimMultiProcessingErrorCollector.getInstance()._reportCurrentStateInvalid(o);
    }

    _reportCurrentStateInvalid(o: SimMultiProcessing) {
        const msg: string = this._buildCurrentStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCurrentStateInvalid(o, msg)
        })(msg));
    }

    _buildCurrentStateInvalidMsg(o: SimMultiProcessing): string {
        return "CurrentState attribute of SimMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRunningInvalid(o: SimMultiProcessing) {
        SimMultiProcessingErrorCollector.getInstance()._reportRunningInvalid(o);
    }

    _reportRunningInvalid(o: SimMultiProcessing) {
        const msg: string = this._buildRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRunningInvalid(o, msg)
        })(msg));
    }

    _buildRunningInvalidMsg(o: SimMultiProcessing): string {
        return "Running attribute of SimMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActionLogInvalid(o: SimMultiProcessing) {
        SimMultiProcessingErrorCollector.getInstance()._reportActionLogInvalid(o);
    }

    _reportActionLogInvalid(o: SimMultiProcessing) {
        const msg: string = this._buildActionLogInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActionLogInvalid(o, msg)
        })(msg));
    }

    _buildActionLogInvalidMsg(o: SimMultiProcessing): string {
        return "ActionLog attribute of SimMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConfigInvalid(o: SimMultiProcessing) {
        SimMultiProcessingErrorCollector.getInstance()._reportConfigInvalid(o);
    }

    _reportConfigInvalid(o: SimMultiProcessing) {
        const msg: string = this._buildConfigInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConfigInvalid(o, msg)
        })(msg));
    }

    _buildConfigInvalidMsg(o: SimMultiProcessing): string {
        return "Config association of SimMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportResultInvalid(o: SimMultiProcessing) {
        SimMultiProcessingErrorCollector.getInstance()._reportResultInvalid(o);
    }

    _reportResultInvalid(o: SimMultiProcessing) {
        const msg: string = this._buildResultInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyResultInvalid(o, msg)
        })(msg));
    }

    _buildResultInvalidMsg(o: SimMultiProcessing): string {
        return "Result association of SimMultiProcessing with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimMultiProcessingErrorCollector["__class"] = "dtps.SimMultiProcessingErrorCollector";




import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimMultiProcessingErrorObserver } from 'dtps/SimMultiProcessingErrorObserver';

