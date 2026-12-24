/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class HighBayTwinErrorCollector {
    static instance: HighBayTwinErrorCollector = null;

    observers: IUMLPList<HighBayTwinErrorObserver>;

    public static init() {
        HighBayTwinErrorCollector.instance = new HighBayTwinErrorCollector();
    }

    public static initMe(errorCollector: HighBayTwinErrorCollector) {
        HighBayTwinErrorCollector.instance = errorCollector;
    }

    public static getInstance(): HighBayTwinErrorCollector {
        if (HighBayTwinErrorCollector.instance == null){
            HighBayTwinErrorCollector.init();
        }
        return HighBayTwinErrorCollector.instance;
    }

    public static async addErrorObserver(observer: HighBayTwinErrorObserver) {
        await HighBayTwinErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: HighBayTwinErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: HighBayTwinErrorObserver): Promise<boolean> {
        return await HighBayTwinErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: HighBayTwinErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: HighBayTwinErrorObserver): Promise<boolean> {
        return await HighBayTwinErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: HighBayTwinErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportCantileverForwardInvalid(o: HighBayTwin) {
        HighBayTwinErrorCollector.getInstance()._reportCantileverForwardInvalid(o);
    }

    _reportCantileverForwardInvalid(o: HighBayTwin) {
        const msg: string = this._buildCantileverForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCantileverForwardInvalid(o, msg)
        })(msg));
    }

    _buildCantileverForwardInvalidMsg(o: HighBayTwin): string {
        return "CantileverForward attribute of HighBayTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCantileverBackwardInvalid(o: HighBayTwin) {
        HighBayTwinErrorCollector.getInstance()._reportCantileverBackwardInvalid(o);
    }

    _reportCantileverBackwardInvalid(o: HighBayTwin) {
        const msg: string = this._buildCantileverBackwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCantileverBackwardInvalid(o, msg)
        })(msg));
    }

    _buildCantileverBackwardInvalidMsg(o: HighBayTwin): string {
        return "CantileverBackward attribute of HighBayTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCantileverUpInvalid(o: HighBayTwin) {
        HighBayTwinErrorCollector.getInstance()._reportCantileverUpInvalid(o);
    }

    _reportCantileverUpInvalid(o: HighBayTwin) {
        const msg: string = this._buildCantileverUpInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCantileverUpInvalid(o, msg)
        })(msg));
    }

    _buildCantileverUpInvalidMsg(o: HighBayTwin): string {
        return "CantileverUp attribute of HighBayTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCantileverDownInvalid(o: HighBayTwin) {
        HighBayTwinErrorCollector.getInstance()._reportCantileverDownInvalid(o);
    }

    _reportCantileverDownInvalid(o: HighBayTwin) {
        const msg: string = this._buildCantileverDownInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCantileverDownInvalid(o, msg)
        })(msg));
    }

    _buildCantileverDownInvalidMsg(o: HighBayTwin): string {
        return "CantileverDown attribute of HighBayTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConveyorForwardInvalid(o: HighBayTwin) {
        HighBayTwinErrorCollector.getInstance()._reportConveyorForwardInvalid(o);
    }

    _reportConveyorForwardInvalid(o: HighBayTwin) {
        const msg: string = this._buildConveyorForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorForwardInvalid(o, msg)
        })(msg));
    }

    _buildConveyorForwardInvalidMsg(o: HighBayTwin): string {
        return "ConveyorForward attribute of HighBayTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConveyorBackwardInvalid(o: HighBayTwin) {
        HighBayTwinErrorCollector.getInstance()._reportConveyorBackwardInvalid(o);
    }

    _reportConveyorBackwardInvalid(o: HighBayTwin) {
        const msg: string = this._buildConveyorBackwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorBackwardInvalid(o, msg)
        })(msg));
    }

    _buildConveyorBackwardInvalidMsg(o: HighBayTwin): string {
        return "ConveyorBackward attribute of HighBayTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportHorizontalInvalid(o: HighBayTwin) {
        HighBayTwinErrorCollector.getInstance()._reportHorizontalInvalid(o);
    }

    _reportHorizontalInvalid(o: HighBayTwin) {
        const msg: string = this._buildHorizontalInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyHorizontalInvalid(o, msg)
        })(msg));
    }

    _buildHorizontalInvalidMsg(o: HighBayTwin): string {
        return "Horizontal attribute of HighBayTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportHeightInvalid(o: HighBayTwin) {
        HighBayTwinErrorCollector.getInstance()._reportHeightInvalid(o);
    }

    _reportHeightInvalid(o: HighBayTwin) {
        const msg: string = this._buildHeightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyHeightInvalid(o, msg)
        })(msg));
    }

    _buildHeightInvalidMsg(o: HighBayTwin): string {
        return "Height attribute of HighBayTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: HighBayTwin) {
        HighBayTwinErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: HighBayTwin) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: HighBayTwin): string {
        return "MachineName attribute of HighBayTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: HighBayTwin) {
        HighBayTwinErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: HighBayTwin) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: HighBayTwin): string {
        return "State attribute of HighBayTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: HighBayTwin) {
        HighBayTwinErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: HighBayTwin) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: HighBayTwin): string {
        return "Timestamp attribute of HighBayTwin with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
HighBayTwinErrorCollector["__class"] = "ftdt.HighBayTwinErrorCollector";




import { HighBayTwin } from 'ftdt/HighBayTwin';


import { HighBayTwinErrorObserver } from 'ftdt/HighBayTwinErrorObserver';

