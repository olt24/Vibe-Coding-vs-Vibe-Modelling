/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SortingLineTwinErrorCollector {
    static instance: SortingLineTwinErrorCollector = null;

    observers: IUMLPList<SortingLineTwinErrorObserver>;

    public static init() {
        SortingLineTwinErrorCollector.instance = new SortingLineTwinErrorCollector();
    }

    public static initMe(errorCollector: SortingLineTwinErrorCollector) {
        SortingLineTwinErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SortingLineTwinErrorCollector {
        if (SortingLineTwinErrorCollector.instance == null){
            SortingLineTwinErrorCollector.init();
        }
        return SortingLineTwinErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SortingLineTwinErrorObserver) {
        await SortingLineTwinErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SortingLineTwinErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SortingLineTwinErrorObserver): Promise<boolean> {
        return await SortingLineTwinErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SortingLineTwinErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SortingLineTwinErrorObserver): Promise<boolean> {
        return await SortingLineTwinErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SortingLineTwinErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportConveyorRunningInvalid(o: SortingLineTwin) {
        SortingLineTwinErrorCollector.getInstance()._reportConveyorRunningInvalid(o);
    }

    _reportConveyorRunningInvalid(o: SortingLineTwin) {
        const msg: string = this._buildConveyorRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorRunningInvalid(o, msg)
        })(msg));
    }

    _buildConveyorRunningInvalidMsg(o: SortingLineTwin): string {
        return "ConveyorRunning attribute of SortingLineTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportColorPresentInvalid(o: SortingLineTwin) {
        SortingLineTwinErrorCollector.getInstance()._reportColorPresentInvalid(o);
    }

    _reportColorPresentInvalid(o: SortingLineTwin) {
        const msg: string = this._buildColorPresentInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyColorPresentInvalid(o, msg)
        })(msg));
    }

    _buildColorPresentInvalidMsg(o: SortingLineTwin): string {
        return "ColorPresent attribute of SortingLineTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportEjectedToBranchInvalid(o: SortingLineTwin) {
        SortingLineTwinErrorCollector.getInstance()._reportEjectedToBranchInvalid(o);
    }

    _reportEjectedToBranchInvalid(o: SortingLineTwin) {
        const msg: string = this._buildEjectedToBranchInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyEjectedToBranchInvalid(o, msg)
        })(msg));
    }

    _buildEjectedToBranchInvalidMsg(o: SortingLineTwin): string {
        return "EjectedToBranch attribute of SortingLineTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: SortingLineTwin) {
        SortingLineTwinErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: SortingLineTwin) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: SortingLineTwin): string {
        return "MachineName attribute of SortingLineTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: SortingLineTwin) {
        SortingLineTwinErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: SortingLineTwin) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: SortingLineTwin): string {
        return "State attribute of SortingLineTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: SortingLineTwin) {
        SortingLineTwinErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: SortingLineTwin) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: SortingLineTwin): string {
        return "Timestamp attribute of SortingLineTwin with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SortingLineTwinErrorCollector["__class"] = "ftdt.SortingLineTwinErrorCollector";




import { SortingLineTwin } from 'ftdt/SortingLineTwin';


import { SortingLineTwinErrorObserver } from 'ftdt/SortingLineTwinErrorObserver';

