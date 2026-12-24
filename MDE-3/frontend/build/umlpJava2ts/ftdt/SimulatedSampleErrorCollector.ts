/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimulatedSampleErrorCollector {
    static instance: SimulatedSampleErrorCollector = null;

    observers: IUMLPList<SimulatedSampleErrorObserver>;

    public static init() {
        SimulatedSampleErrorCollector.instance = new SimulatedSampleErrorCollector();
    }

    public static initMe(errorCollector: SimulatedSampleErrorCollector) {
        SimulatedSampleErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimulatedSampleErrorCollector {
        if (SimulatedSampleErrorCollector.instance == null){
            SimulatedSampleErrorCollector.init();
        }
        return SimulatedSampleErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimulatedSampleErrorObserver) {
        await SimulatedSampleErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimulatedSampleErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimulatedSampleErrorObserver): Promise<boolean> {
        return await SimulatedSampleErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimulatedSampleErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimulatedSampleErrorObserver): Promise<boolean> {
        return await SimulatedSampleErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimulatedSampleErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportMachineNameInvalid(o: SimulatedSample) {
        SimulatedSampleErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: SimulatedSample) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: SimulatedSample): string {
        return "MachineName attribute of SimulatedSample with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: SimulatedSample) {
        SimulatedSampleErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: SimulatedSample) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: SimulatedSample): string {
        return "Timestamp attribute of SimulatedSample with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRunningInvalid(o: SimulatedSample) {
        SimulatedSampleErrorCollector.getInstance()._reportRunningInvalid(o);
    }

    _reportRunningInvalid(o: SimulatedSample) {
        const msg: string = this._buildRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRunningInvalid(o, msg)
        })(msg));
    }

    _buildRunningInvalidMsg(o: SimulatedSample): string {
        return "Running attribute of SimulatedSample with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimulatedSampleErrorCollector["__class"] = "ftdt.SimulatedSampleErrorCollector";




import { SimulatedSample } from 'ftdt/SimulatedSample';


import { SimulatedSampleErrorObserver } from 'ftdt/SimulatedSampleErrorObserver';

