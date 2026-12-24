/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class ConveyorBeltTwinErrorCollector {
    static instance: ConveyorBeltTwinErrorCollector = null;

    observers: IUMLPList<ConveyorBeltTwinErrorObserver>;

    public static init() {
        ConveyorBeltTwinErrorCollector.instance = new ConveyorBeltTwinErrorCollector();
    }

    public static initMe(errorCollector: ConveyorBeltTwinErrorCollector) {
        ConveyorBeltTwinErrorCollector.instance = errorCollector;
    }

    public static getInstance(): ConveyorBeltTwinErrorCollector {
        if (ConveyorBeltTwinErrorCollector.instance == null){
            ConveyorBeltTwinErrorCollector.init();
        }
        return ConveyorBeltTwinErrorCollector.instance;
    }

    public static async addErrorObserver(observer: ConveyorBeltTwinErrorObserver) {
        await ConveyorBeltTwinErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: ConveyorBeltTwinErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: ConveyorBeltTwinErrorObserver): Promise<boolean> {
        return await ConveyorBeltTwinErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: ConveyorBeltTwinErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: ConveyorBeltTwinErrorObserver): Promise<boolean> {
        return await ConveyorBeltTwinErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: ConveyorBeltTwinErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportForwardInvalid(o: ConveyorBeltTwin) {
        ConveyorBeltTwinErrorCollector.getInstance()._reportForwardInvalid(o);
    }

    _reportForwardInvalid(o: ConveyorBeltTwin) {
        const msg: string = this._buildForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyForwardInvalid(o, msg)
        })(msg));
    }

    _buildForwardInvalidMsg(o: ConveyorBeltTwin): string {
        return "Forward attribute of ConveyorBeltTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConveyorRunningInvalid(o: ConveyorBeltTwin) {
        ConveyorBeltTwinErrorCollector.getInstance()._reportConveyorRunningInvalid(o);
    }

    _reportConveyorRunningInvalid(o: ConveyorBeltTwin) {
        const msg: string = this._buildConveyorRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorRunningInvalid(o, msg)
        })(msg));
    }

    _buildConveyorRunningInvalidMsg(o: ConveyorBeltTwin): string {
        return "ConveyorRunning attribute of ConveyorBeltTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: ConveyorBeltTwin) {
        ConveyorBeltTwinErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: ConveyorBeltTwin) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: ConveyorBeltTwin): string {
        return "MachineName attribute of ConveyorBeltTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: ConveyorBeltTwin) {
        ConveyorBeltTwinErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: ConveyorBeltTwin) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: ConveyorBeltTwin): string {
        return "State attribute of ConveyorBeltTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: ConveyorBeltTwin) {
        ConveyorBeltTwinErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: ConveyorBeltTwin) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: ConveyorBeltTwin): string {
        return "Timestamp attribute of ConveyorBeltTwin with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
ConveyorBeltTwinErrorCollector["__class"] = "ftdt.ConveyorBeltTwinErrorCollector";




import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';


import { ConveyorBeltTwinErrorObserver } from 'ftdt/ConveyorBeltTwinErrorObserver';

