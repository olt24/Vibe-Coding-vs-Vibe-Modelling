/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class HighBaySnapshotErrorCollector {
    static instance: HighBaySnapshotErrorCollector = null;

    observers: IUMLPList<HighBaySnapshotErrorObserver>;

    public static init() {
        HighBaySnapshotErrorCollector.instance = new HighBaySnapshotErrorCollector();
    }

    public static initMe(errorCollector: HighBaySnapshotErrorCollector) {
        HighBaySnapshotErrorCollector.instance = errorCollector;
    }

    public static getInstance(): HighBaySnapshotErrorCollector {
        if (HighBaySnapshotErrorCollector.instance == null){
            HighBaySnapshotErrorCollector.init();
        }
        return HighBaySnapshotErrorCollector.instance;
    }

    public static async addErrorObserver(observer: HighBaySnapshotErrorObserver) {
        await HighBaySnapshotErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: HighBaySnapshotErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: HighBaySnapshotErrorObserver): Promise<boolean> {
        return await HighBaySnapshotErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: HighBaySnapshotErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: HighBaySnapshotErrorObserver): Promise<boolean> {
        return await HighBaySnapshotErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: HighBaySnapshotErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportCantileverForwardInvalid(o: HighBaySnapshot) {
        HighBaySnapshotErrorCollector.getInstance()._reportCantileverForwardInvalid(o);
    }

    _reportCantileverForwardInvalid(o: HighBaySnapshot) {
        const msg: string = this._buildCantileverForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCantileverForwardInvalid(o, msg)
        })(msg));
    }

    _buildCantileverForwardInvalidMsg(o: HighBaySnapshot): string {
        return "CantileverForward attribute of HighBaySnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCantileverBackwardInvalid(o: HighBaySnapshot) {
        HighBaySnapshotErrorCollector.getInstance()._reportCantileverBackwardInvalid(o);
    }

    _reportCantileverBackwardInvalid(o: HighBaySnapshot) {
        const msg: string = this._buildCantileverBackwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCantileverBackwardInvalid(o, msg)
        })(msg));
    }

    _buildCantileverBackwardInvalidMsg(o: HighBaySnapshot): string {
        return "CantileverBackward attribute of HighBaySnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCantileverUpInvalid(o: HighBaySnapshot) {
        HighBaySnapshotErrorCollector.getInstance()._reportCantileverUpInvalid(o);
    }

    _reportCantileverUpInvalid(o: HighBaySnapshot) {
        const msg: string = this._buildCantileverUpInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCantileverUpInvalid(o, msg)
        })(msg));
    }

    _buildCantileverUpInvalidMsg(o: HighBaySnapshot): string {
        return "CantileverUp attribute of HighBaySnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCantileverDownInvalid(o: HighBaySnapshot) {
        HighBaySnapshotErrorCollector.getInstance()._reportCantileverDownInvalid(o);
    }

    _reportCantileverDownInvalid(o: HighBaySnapshot) {
        const msg: string = this._buildCantileverDownInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCantileverDownInvalid(o, msg)
        })(msg));
    }

    _buildCantileverDownInvalidMsg(o: HighBaySnapshot): string {
        return "CantileverDown attribute of HighBaySnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConveyorForwardInvalid(o: HighBaySnapshot) {
        HighBaySnapshotErrorCollector.getInstance()._reportConveyorForwardInvalid(o);
    }

    _reportConveyorForwardInvalid(o: HighBaySnapshot) {
        const msg: string = this._buildConveyorForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorForwardInvalid(o, msg)
        })(msg));
    }

    _buildConveyorForwardInvalidMsg(o: HighBaySnapshot): string {
        return "ConveyorForward attribute of HighBaySnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConveyorBackwardInvalid(o: HighBaySnapshot) {
        HighBaySnapshotErrorCollector.getInstance()._reportConveyorBackwardInvalid(o);
    }

    _reportConveyorBackwardInvalid(o: HighBaySnapshot) {
        const msg: string = this._buildConveyorBackwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorBackwardInvalid(o, msg)
        })(msg));
    }

    _buildConveyorBackwardInvalidMsg(o: HighBaySnapshot): string {
        return "ConveyorBackward attribute of HighBaySnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportHorizontalInvalid(o: HighBaySnapshot) {
        HighBaySnapshotErrorCollector.getInstance()._reportHorizontalInvalid(o);
    }

    _reportHorizontalInvalid(o: HighBaySnapshot) {
        const msg: string = this._buildHorizontalInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyHorizontalInvalid(o, msg)
        })(msg));
    }

    _buildHorizontalInvalidMsg(o: HighBaySnapshot): string {
        return "Horizontal attribute of HighBaySnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportHeightInvalid(o: HighBaySnapshot) {
        HighBaySnapshotErrorCollector.getInstance()._reportHeightInvalid(o);
    }

    _reportHeightInvalid(o: HighBaySnapshot) {
        const msg: string = this._buildHeightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyHeightInvalid(o, msg)
        })(msg));
    }

    _buildHeightInvalidMsg(o: HighBaySnapshot): string {
        return "Height attribute of HighBaySnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: HighBaySnapshot) {
        HighBaySnapshotErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: HighBaySnapshot) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: HighBaySnapshot): string {
        return "MachineName attribute of HighBaySnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: HighBaySnapshot) {
        HighBaySnapshotErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: HighBaySnapshot) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: HighBaySnapshot): string {
        return "State attribute of HighBaySnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: HighBaySnapshot) {
        HighBaySnapshotErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: HighBaySnapshot) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: HighBaySnapshot): string {
        return "Timestamp attribute of HighBaySnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
HighBaySnapshotErrorCollector["__class"] = "ftdt.HighBaySnapshotErrorCollector";




import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { HighBaySnapshotErrorObserver } from 'ftdt/HighBaySnapshotErrorObserver';

