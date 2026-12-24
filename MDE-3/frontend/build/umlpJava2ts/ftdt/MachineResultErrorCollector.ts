/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MachineResultErrorCollector {
    static instance: MachineResultErrorCollector = null;

    observers: IUMLPList<MachineResultErrorObserver>;

    public static init() {
        MachineResultErrorCollector.instance = new MachineResultErrorCollector();
    }

    public static initMe(errorCollector: MachineResultErrorCollector) {
        MachineResultErrorCollector.instance = errorCollector;
    }

    public static getInstance(): MachineResultErrorCollector {
        if (MachineResultErrorCollector.instance == null){
            MachineResultErrorCollector.init();
        }
        return MachineResultErrorCollector.instance;
    }

    public static async addErrorObserver(observer: MachineResultErrorObserver) {
        await MachineResultErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: MachineResultErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: MachineResultErrorObserver): Promise<boolean> {
        return await MachineResultErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: MachineResultErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: MachineResultErrorObserver): Promise<boolean> {
        return await MachineResultErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: MachineResultErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportMachineNameInvalid(o: MachineResult) {
        MachineResultErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: MachineResult) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: MachineResult): string {
        return "MachineName attribute of MachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportEnergyInvalid(o: MachineResult) {
        MachineResultErrorCollector.getInstance()._reportEnergyInvalid(o);
    }

    _reportEnergyInvalid(o: MachineResult) {
        const msg: string = this._buildEnergyInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyEnergyInvalid(o, msg)
        })(msg));
    }

    _buildEnergyInvalidMsg(o: MachineResult): string {
        return "Energy attribute of MachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportOverheatingCounterInvalid(o: MachineResult) {
        MachineResultErrorCollector.getInstance()._reportOverheatingCounterInvalid(o);
    }

    _reportOverheatingCounterInvalid(o: MachineResult) {
        const msg: string = this._buildOverheatingCounterInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyOverheatingCounterInvalid(o, msg)
        })(msg));
    }

    _buildOverheatingCounterInvalidMsg(o: MachineResult): string {
        return "OverheatingCounter attribute of MachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportProcessedStepsInvalid(o: MachineResult) {
        MachineResultErrorCollector.getInstance()._reportProcessedStepsInvalid(o);
    }

    _reportProcessedStepsInvalid(o: MachineResult) {
        const msg: string = this._buildProcessedStepsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyProcessedStepsInvalid(o, msg)
        })(msg));
    }

    _buildProcessedStepsInvalidMsg(o: MachineResult): string {
        return "ProcessedSteps attribute of MachineResult with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
MachineResultErrorCollector["__class"] = "ftdt.MachineResultErrorCollector";




import { MachineResult } from 'ftdt/MachineResult';


import { MachineResultErrorObserver } from 'ftdt/MachineResultErrorObserver';

