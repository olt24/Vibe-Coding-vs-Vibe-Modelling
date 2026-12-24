/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class ActivitySampleErrorCollector {
    static instance: ActivitySampleErrorCollector = null;

    observers: IUMLPList<ActivitySampleErrorObserver>;

    public static init() {
        ActivitySampleErrorCollector.instance = new ActivitySampleErrorCollector();
    }

    public static initMe(errorCollector: ActivitySampleErrorCollector) {
        ActivitySampleErrorCollector.instance = errorCollector;
    }

    public static getInstance(): ActivitySampleErrorCollector {
        if (ActivitySampleErrorCollector.instance == null){
            ActivitySampleErrorCollector.init();
        }
        return ActivitySampleErrorCollector.instance;
    }

    public static async addErrorObserver(observer: ActivitySampleErrorObserver) {
        await ActivitySampleErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: ActivitySampleErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: ActivitySampleErrorObserver): Promise<boolean> {
        return await ActivitySampleErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: ActivitySampleErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: ActivitySampleErrorObserver): Promise<boolean> {
        return await ActivitySampleErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: ActivitySampleErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportMachineNameInvalid(o: ActivitySample) {
        ActivitySampleErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: ActivitySample) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: ActivitySample): string {
        return "MachineName attribute of ActivitySample with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: ActivitySample) {
        ActivitySampleErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: ActivitySample) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: ActivitySample): string {
        return "Timestamp attribute of ActivitySample with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRunningInvalid(o: ActivitySample) {
        ActivitySampleErrorCollector.getInstance()._reportRunningInvalid(o);
    }

    _reportRunningInvalid(o: ActivitySample) {
        const msg: string = this._buildRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRunningInvalid(o, msg)
        })(msg));
    }

    _buildRunningInvalidMsg(o: ActivitySample): string {
        return "Running attribute of ActivitySample with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSimulatedInvalid(o: ActivitySample) {
        ActivitySampleErrorCollector.getInstance()._reportSimulatedInvalid(o);
    }

    _reportSimulatedInvalid(o: ActivitySample) {
        const msg: string = this._buildSimulatedInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySimulatedInvalid(o, msg)
        })(msg));
    }

    _buildSimulatedInvalidMsg(o: ActivitySample): string {
        return "Simulated attribute of ActivitySample with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
ActivitySampleErrorCollector["__class"] = "ftdt.ActivitySampleErrorCollector";




import { ActivitySample } from 'ftdt/ActivitySample';


import { ActivitySampleErrorObserver } from 'ftdt/ActivitySampleErrorObserver';

