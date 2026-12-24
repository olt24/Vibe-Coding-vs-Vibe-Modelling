/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class HighBayDataErrorCollector {
    static instance: HighBayDataErrorCollector = null;

    observers: IUMLPList<HighBayDataErrorObserver>;

    public static init() {
        HighBayDataErrorCollector.instance = new HighBayDataErrorCollector();
    }

    public static initMe(errorCollector: HighBayDataErrorCollector) {
        HighBayDataErrorCollector.instance = errorCollector;
    }

    public static getInstance(): HighBayDataErrorCollector {
        if (HighBayDataErrorCollector.instance == null){
            HighBayDataErrorCollector.init();
        }
        return HighBayDataErrorCollector.instance;
    }

    public static async addErrorObserver(observer: HighBayDataErrorObserver) {
        await HighBayDataErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: HighBayDataErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: HighBayDataErrorObserver): Promise<boolean> {
        return await HighBayDataErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: HighBayDataErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: HighBayDataErrorObserver): Promise<boolean> {
        return await HighBayDataErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: HighBayDataErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportCantileverForwardInvalid(o: HighBayData) {
        HighBayDataErrorCollector.getInstance()._reportCantileverForwardInvalid(o);
    }

    _reportCantileverForwardInvalid(o: HighBayData) {
        const msg: string = this._buildCantileverForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCantileverForwardInvalid(o, msg)
        })(msg));
    }

    _buildCantileverForwardInvalidMsg(o: HighBayData): string {
        return "CantileverForward attribute of HighBayData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCantileverBackwardInvalid(o: HighBayData) {
        HighBayDataErrorCollector.getInstance()._reportCantileverBackwardInvalid(o);
    }

    _reportCantileverBackwardInvalid(o: HighBayData) {
        const msg: string = this._buildCantileverBackwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCantileverBackwardInvalid(o, msg)
        })(msg));
    }

    _buildCantileverBackwardInvalidMsg(o: HighBayData): string {
        return "CantileverBackward attribute of HighBayData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCantileverUpInvalid(o: HighBayData) {
        HighBayDataErrorCollector.getInstance()._reportCantileverUpInvalid(o);
    }

    _reportCantileverUpInvalid(o: HighBayData) {
        const msg: string = this._buildCantileverUpInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCantileverUpInvalid(o, msg)
        })(msg));
    }

    _buildCantileverUpInvalidMsg(o: HighBayData): string {
        return "CantileverUp attribute of HighBayData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCantileverDownInvalid(o: HighBayData) {
        HighBayDataErrorCollector.getInstance()._reportCantileverDownInvalid(o);
    }

    _reportCantileverDownInvalid(o: HighBayData) {
        const msg: string = this._buildCantileverDownInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCantileverDownInvalid(o, msg)
        })(msg));
    }

    _buildCantileverDownInvalidMsg(o: HighBayData): string {
        return "CantileverDown attribute of HighBayData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConveyorForwardInvalid(o: HighBayData) {
        HighBayDataErrorCollector.getInstance()._reportConveyorForwardInvalid(o);
    }

    _reportConveyorForwardInvalid(o: HighBayData) {
        const msg: string = this._buildConveyorForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorForwardInvalid(o, msg)
        })(msg));
    }

    _buildConveyorForwardInvalidMsg(o: HighBayData): string {
        return "ConveyorForward attribute of HighBayData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConveyorBackwardInvalid(o: HighBayData) {
        HighBayDataErrorCollector.getInstance()._reportConveyorBackwardInvalid(o);
    }

    _reportConveyorBackwardInvalid(o: HighBayData) {
        const msg: string = this._buildConveyorBackwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorBackwardInvalid(o, msg)
        })(msg));
    }

    _buildConveyorBackwardInvalidMsg(o: HighBayData): string {
        return "ConveyorBackward attribute of HighBayData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportHorizontalInvalid(o: HighBayData) {
        HighBayDataErrorCollector.getInstance()._reportHorizontalInvalid(o);
    }

    _reportHorizontalInvalid(o: HighBayData) {
        const msg: string = this._buildHorizontalInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyHorizontalInvalid(o, msg)
        })(msg));
    }

    _buildHorizontalInvalidMsg(o: HighBayData): string {
        return "Horizontal attribute of HighBayData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportHeightInvalid(o: HighBayData) {
        HighBayDataErrorCollector.getInstance()._reportHeightInvalid(o);
    }

    _reportHeightInvalid(o: HighBayData) {
        const msg: string = this._buildHeightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyHeightInvalid(o, msg)
        })(msg));
    }

    _buildHeightInvalidMsg(o: HighBayData): string {
        return "Height attribute of HighBayData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: HighBayData) {
        HighBayDataErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: HighBayData) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: HighBayData): string {
        return "MachineName attribute of HighBayData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: HighBayData) {
        HighBayDataErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: HighBayData) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: HighBayData): string {
        return "State attribute of HighBayData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: HighBayData) {
        HighBayDataErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: HighBayData) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: HighBayData): string {
        return "Timestamp attribute of HighBayData with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
HighBayDataErrorCollector["__class"] = "ftdt.HighBayDataErrorCollector";




import { HighBayData } from 'ftdt/HighBayData';


import { HighBayDataErrorObserver } from 'ftdt/HighBayDataErrorObserver';

