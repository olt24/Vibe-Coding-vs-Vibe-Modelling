/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimulatedActivitySampleErrorCollector {
    static instance: SimulatedActivitySampleErrorCollector = null;

    observers: IUMLPList<SimulatedActivitySampleErrorObserver>;

    public static init() {
        SimulatedActivitySampleErrorCollector.instance = new SimulatedActivitySampleErrorCollector();
    }

    public static initMe(errorCollector: SimulatedActivitySampleErrorCollector) {
        SimulatedActivitySampleErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimulatedActivitySampleErrorCollector {
        if (SimulatedActivitySampleErrorCollector.instance == null){
            SimulatedActivitySampleErrorCollector.init();
        }
        return SimulatedActivitySampleErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimulatedActivitySampleErrorObserver) {
        await SimulatedActivitySampleErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimulatedActivitySampleErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimulatedActivitySampleErrorObserver): Promise<boolean> {
        return await SimulatedActivitySampleErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimulatedActivitySampleErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimulatedActivitySampleErrorObserver): Promise<boolean> {
        return await SimulatedActivitySampleErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimulatedActivitySampleErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportMachineNameInvalid(o: SimulatedActivitySample) {
        SimulatedActivitySampleErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: SimulatedActivitySample) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: SimulatedActivitySample): string {
        return "MachineName attribute of SimulatedActivitySample with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: SimulatedActivitySample) {
        SimulatedActivitySampleErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: SimulatedActivitySample) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: SimulatedActivitySample): string {
        return "Timestamp attribute of SimulatedActivitySample with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRunningInvalid(o: SimulatedActivitySample) {
        SimulatedActivitySampleErrorCollector.getInstance()._reportRunningInvalid(o);
    }

    _reportRunningInvalid(o: SimulatedActivitySample) {
        const msg: string = this._buildRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRunningInvalid(o, msg)
        })(msg));
    }

    _buildRunningInvalidMsg(o: SimulatedActivitySample): string {
        return "Running attribute of SimulatedActivitySample with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimulatedActivitySampleErrorCollector["__class"] = "ftdt.SimulatedActivitySampleErrorCollector";




import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';


import { SimulatedActivitySampleErrorObserver } from 'ftdt/SimulatedActivitySampleErrorObserver';

