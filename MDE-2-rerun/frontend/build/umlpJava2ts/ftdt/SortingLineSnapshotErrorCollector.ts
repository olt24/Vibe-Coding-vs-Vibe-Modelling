/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SortingLineSnapshotErrorCollector {
    static instance: SortingLineSnapshotErrorCollector = null;

    observers: IUMLPList<SortingLineSnapshotErrorObserver>;

    public static init() {
        SortingLineSnapshotErrorCollector.instance = new SortingLineSnapshotErrorCollector();
    }

    public static initMe(errorCollector: SortingLineSnapshotErrorCollector) {
        SortingLineSnapshotErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SortingLineSnapshotErrorCollector {
        if (SortingLineSnapshotErrorCollector.instance == null){
            SortingLineSnapshotErrorCollector.init();
        }
        return SortingLineSnapshotErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SortingLineSnapshotErrorObserver) {
        await SortingLineSnapshotErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SortingLineSnapshotErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SortingLineSnapshotErrorObserver): Promise<boolean> {
        return await SortingLineSnapshotErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SortingLineSnapshotErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SortingLineSnapshotErrorObserver): Promise<boolean> {
        return await SortingLineSnapshotErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SortingLineSnapshotErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportConveyorRunningInvalid(o: SortingLineSnapshot) {
        SortingLineSnapshotErrorCollector.getInstance()._reportConveyorRunningInvalid(o);
    }

    _reportConveyorRunningInvalid(o: SortingLineSnapshot) {
        const msg: string = this._buildConveyorRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConveyorRunningInvalid(o, msg)
        })(msg));
    }

    _buildConveyorRunningInvalidMsg(o: SortingLineSnapshot): string {
        return "ConveyorRunning attribute of SortingLineSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportColorPresentInvalid(o: SortingLineSnapshot) {
        SortingLineSnapshotErrorCollector.getInstance()._reportColorPresentInvalid(o);
    }

    _reportColorPresentInvalid(o: SortingLineSnapshot) {
        const msg: string = this._buildColorPresentInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyColorPresentInvalid(o, msg)
        })(msg));
    }

    _buildColorPresentInvalidMsg(o: SortingLineSnapshot): string {
        return "ColorPresent attribute of SortingLineSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportEjectedToBranchInvalid(o: SortingLineSnapshot) {
        SortingLineSnapshotErrorCollector.getInstance()._reportEjectedToBranchInvalid(o);
    }

    _reportEjectedToBranchInvalid(o: SortingLineSnapshot) {
        const msg: string = this._buildEjectedToBranchInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyEjectedToBranchInvalid(o, msg)
        })(msg));
    }

    _buildEjectedToBranchInvalidMsg(o: SortingLineSnapshot): string {
        return "EjectedToBranch attribute of SortingLineSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: SortingLineSnapshot) {
        SortingLineSnapshotErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: SortingLineSnapshot) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: SortingLineSnapshot): string {
        return "MachineName attribute of SortingLineSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: SortingLineSnapshot) {
        SortingLineSnapshotErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: SortingLineSnapshot) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: SortingLineSnapshot): string {
        return "State attribute of SortingLineSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: SortingLineSnapshot) {
        SortingLineSnapshotErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: SortingLineSnapshot) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: SortingLineSnapshot): string {
        return "Timestamp attribute of SortingLineSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SortingLineSnapshotErrorCollector["__class"] = "ftdt.SortingLineSnapshotErrorCollector";




import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';


import { SortingLineSnapshotErrorObserver } from 'ftdt/SortingLineSnapshotErrorObserver';

