/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class ConveyorBeltDataErrorCollector {
    static instance: ConveyorBeltDataErrorCollector = null;

    observers: IUMLPList<ConveyorBeltDataErrorObserver>;

    public static init() {
        ConveyorBeltDataErrorCollector.instance = new ConveyorBeltDataErrorCollector();
    }

    public static initMe(errorCollector: ConveyorBeltDataErrorCollector) {
        ConveyorBeltDataErrorCollector.instance = errorCollector;
    }

    public static getInstance(): ConveyorBeltDataErrorCollector {
        if (ConveyorBeltDataErrorCollector.instance == null){
            ConveyorBeltDataErrorCollector.init();
        }
        return ConveyorBeltDataErrorCollector.instance;
    }

    public static async addErrorObserver(observer: ConveyorBeltDataErrorObserver) {
        await ConveyorBeltDataErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: ConveyorBeltDataErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: ConveyorBeltDataErrorObserver): Promise<boolean> {
        return await ConveyorBeltDataErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: ConveyorBeltDataErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: ConveyorBeltDataErrorObserver): Promise<boolean> {
        return await ConveyorBeltDataErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: ConveyorBeltDataErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportForwardInvalid(o: ConveyorBeltData) {
        ConveyorBeltDataErrorCollector.getInstance()._reportForwardInvalid(o);
    }

    _reportForwardInvalid(o: ConveyorBeltData) {
        const msg: string = this._buildForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyForwardInvalid(o, msg)
        })(msg));
    }

    _buildForwardInvalidMsg(o: ConveyorBeltData): string {
        return "Forward attribute of ConveyorBeltData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConveyorRunningInvalid(o: ConveyorBeltData) {
        ConveyorBeltDataErrorCollector.getInstance()._reportConveyorRunningInvalid(o);
    }

    _reportConveyorRunningInvalid(o: ConveyorBeltData) {
        const msg: string = this._buildConveyorRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorRunningInvalid(o, msg)
        })(msg));
    }

    _buildConveyorRunningInvalidMsg(o: ConveyorBeltData): string {
        return "ConveyorRunning attribute of ConveyorBeltData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: ConveyorBeltData) {
        ConveyorBeltDataErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: ConveyorBeltData) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: ConveyorBeltData): string {
        return "MachineName attribute of ConveyorBeltData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: ConveyorBeltData) {
        ConveyorBeltDataErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: ConveyorBeltData) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: ConveyorBeltData): string {
        return "State attribute of ConveyorBeltData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: ConveyorBeltData) {
        ConveyorBeltDataErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: ConveyorBeltData) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: ConveyorBeltData): string {
        return "Timestamp attribute of ConveyorBeltData with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
ConveyorBeltDataErrorCollector["__class"] = "ftdt.ConveyorBeltDataErrorCollector";




import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';


import { ConveyorBeltDataErrorObserver } from 'ftdt/ConveyorBeltDataErrorObserver';

