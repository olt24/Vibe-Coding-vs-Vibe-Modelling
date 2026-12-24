/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SortingLineDataErrorCollector {
    static instance: SortingLineDataErrorCollector = null;

    observers: IUMLPList<SortingLineDataErrorObserver>;

    public static init() {
        SortingLineDataErrorCollector.instance = new SortingLineDataErrorCollector();
    }

    public static initMe(errorCollector: SortingLineDataErrorCollector) {
        SortingLineDataErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SortingLineDataErrorCollector {
        if (SortingLineDataErrorCollector.instance == null){
            SortingLineDataErrorCollector.init();
        }
        return SortingLineDataErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SortingLineDataErrorObserver) {
        await SortingLineDataErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SortingLineDataErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SortingLineDataErrorObserver): Promise<boolean> {
        return await SortingLineDataErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SortingLineDataErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SortingLineDataErrorObserver): Promise<boolean> {
        return await SortingLineDataErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SortingLineDataErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportConveyorRunningInvalid(o: SortingLineData) {
        SortingLineDataErrorCollector.getInstance()._reportConveyorRunningInvalid(o);
    }

    _reportConveyorRunningInvalid(o: SortingLineData) {
        const msg: string = this._buildConveyorRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorRunningInvalid(o, msg)
        })(msg));
    }

    _buildConveyorRunningInvalidMsg(o: SortingLineData): string {
        return "ConveyorRunning attribute of SortingLineData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportColorPresentInvalid(o: SortingLineData) {
        SortingLineDataErrorCollector.getInstance()._reportColorPresentInvalid(o);
    }

    _reportColorPresentInvalid(o: SortingLineData) {
        const msg: string = this._buildColorPresentInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyColorPresentInvalid(o, msg)
        })(msg));
    }

    _buildColorPresentInvalidMsg(o: SortingLineData): string {
        return "ColorPresent attribute of SortingLineData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportEjectedToBranchInvalid(o: SortingLineData) {
        SortingLineDataErrorCollector.getInstance()._reportEjectedToBranchInvalid(o);
    }

    _reportEjectedToBranchInvalid(o: SortingLineData) {
        const msg: string = this._buildEjectedToBranchInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyEjectedToBranchInvalid(o, msg)
        })(msg));
    }

    _buildEjectedToBranchInvalidMsg(o: SortingLineData): string {
        return "EjectedToBranch attribute of SortingLineData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: SortingLineData) {
        SortingLineDataErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: SortingLineData) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: SortingLineData): string {
        return "MachineName attribute of SortingLineData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: SortingLineData) {
        SortingLineDataErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: SortingLineData) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: SortingLineData): string {
        return "State attribute of SortingLineData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: SortingLineData) {
        SortingLineDataErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: SortingLineData) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: SortingLineData): string {
        return "Timestamp attribute of SortingLineData with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SortingLineDataErrorCollector["__class"] = "ftdt.SortingLineDataErrorCollector";




import { SortingLineData } from 'ftdt/SortingLineData';


import { SortingLineDataErrorObserver } from 'ftdt/SortingLineDataErrorObserver';

