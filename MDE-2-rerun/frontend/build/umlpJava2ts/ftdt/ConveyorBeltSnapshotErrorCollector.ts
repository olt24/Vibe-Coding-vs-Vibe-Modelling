/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class ConveyorBeltSnapshotErrorCollector {
    static instance: ConveyorBeltSnapshotErrorCollector = null;

    observers: IUMLPList<ConveyorBeltSnapshotErrorObserver>;

    public static init() {
        ConveyorBeltSnapshotErrorCollector.instance = new ConveyorBeltSnapshotErrorCollector();
    }

    public static initMe(errorCollector: ConveyorBeltSnapshotErrorCollector) {
        ConveyorBeltSnapshotErrorCollector.instance = errorCollector;
    }

    public static getInstance(): ConveyorBeltSnapshotErrorCollector {
        if (ConveyorBeltSnapshotErrorCollector.instance == null){
            ConveyorBeltSnapshotErrorCollector.init();
        }
        return ConveyorBeltSnapshotErrorCollector.instance;
    }

    public static async addErrorObserver(observer: ConveyorBeltSnapshotErrorObserver) {
        await ConveyorBeltSnapshotErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: ConveyorBeltSnapshotErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: ConveyorBeltSnapshotErrorObserver): Promise<boolean> {
        return await ConveyorBeltSnapshotErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: ConveyorBeltSnapshotErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: ConveyorBeltSnapshotErrorObserver): Promise<boolean> {
        return await ConveyorBeltSnapshotErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: ConveyorBeltSnapshotErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportForwardInvalid(o: ConveyorBeltSnapshot) {
        ConveyorBeltSnapshotErrorCollector.getInstance()._reportForwardInvalid(o);
    }

    _reportForwardInvalid(o: ConveyorBeltSnapshot) {
        const msg: string = this._buildForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyForwardInvalid(o, msg)
        })(msg));
    }

    _buildForwardInvalidMsg(o: ConveyorBeltSnapshot): string {
        return "Forward attribute of ConveyorBeltSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConveyorRunningInvalid(o: ConveyorBeltSnapshot) {
        ConveyorBeltSnapshotErrorCollector.getInstance()._reportConveyorRunningInvalid(o);
    }

    _reportConveyorRunningInvalid(o: ConveyorBeltSnapshot) {
        const msg: string = this._buildConveyorRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorRunningInvalid(o, msg)
        })(msg));
    }

    _buildConveyorRunningInvalidMsg(o: ConveyorBeltSnapshot): string {
        return "ConveyorRunning attribute of ConveyorBeltSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: ConveyorBeltSnapshot) {
        ConveyorBeltSnapshotErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: ConveyorBeltSnapshot) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: ConveyorBeltSnapshot): string {
        return "MachineName attribute of ConveyorBeltSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: ConveyorBeltSnapshot) {
        ConveyorBeltSnapshotErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: ConveyorBeltSnapshot) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: ConveyorBeltSnapshot): string {
        return "State attribute of ConveyorBeltSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: ConveyorBeltSnapshot) {
        ConveyorBeltSnapshotErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: ConveyorBeltSnapshot) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: ConveyorBeltSnapshot): string {
        return "Timestamp attribute of ConveyorBeltSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
ConveyorBeltSnapshotErrorCollector["__class"] = "ftdt.ConveyorBeltSnapshotErrorCollector";




import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';


import { ConveyorBeltSnapshotErrorObserver } from 'ftdt/ConveyorBeltSnapshotErrorObserver';

