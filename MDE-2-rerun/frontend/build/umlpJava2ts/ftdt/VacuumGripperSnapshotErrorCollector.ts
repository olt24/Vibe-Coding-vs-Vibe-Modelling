/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class VacuumGripperSnapshotErrorCollector {
    static instance: VacuumGripperSnapshotErrorCollector = null;

    observers: IUMLPList<VacuumGripperSnapshotErrorObserver>;

    public static init() {
        VacuumGripperSnapshotErrorCollector.instance = new VacuumGripperSnapshotErrorCollector();
    }

    public static initMe(errorCollector: VacuumGripperSnapshotErrorCollector) {
        VacuumGripperSnapshotErrorCollector.instance = errorCollector;
    }

    public static getInstance(): VacuumGripperSnapshotErrorCollector {
        if (VacuumGripperSnapshotErrorCollector.instance == null){
            VacuumGripperSnapshotErrorCollector.init();
        }
        return VacuumGripperSnapshotErrorCollector.instance;
    }

    public static async addErrorObserver(observer: VacuumGripperSnapshotErrorObserver) {
        await VacuumGripperSnapshotErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: VacuumGripperSnapshotErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: VacuumGripperSnapshotErrorObserver): Promise<boolean> {
        return await VacuumGripperSnapshotErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: VacuumGripperSnapshotErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: VacuumGripperSnapshotErrorObserver): Promise<boolean> {
        return await VacuumGripperSnapshotErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: VacuumGripperSnapshotErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportRotationInvalid(o: VacuumGripperSnapshot) {
        VacuumGripperSnapshotErrorCollector.getInstance()._reportRotationInvalid(o);
    }

    _reportRotationInvalid(o: VacuumGripperSnapshot) {
        const msg: string = this._buildRotationInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRotationInvalid(o, msg)
        })(msg));
    }

    _buildRotationInvalidMsg(o: VacuumGripperSnapshot): string {
        return "Rotation attribute of VacuumGripperSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportHeightInvalid(o: VacuumGripperSnapshot) {
        VacuumGripperSnapshotErrorCollector.getInstance()._reportHeightInvalid(o);
    }

    _reportHeightInvalid(o: VacuumGripperSnapshot) {
        const msg: string = this._buildHeightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyHeightInvalid(o, msg)
        })(msg));
    }

    _buildHeightInvalidMsg(o: VacuumGripperSnapshot): string {
        return "Height attribute of VacuumGripperSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportForwardInvalid(o: VacuumGripperSnapshot) {
        VacuumGripperSnapshotErrorCollector.getInstance()._reportForwardInvalid(o);
    }

    _reportForwardInvalid(o: VacuumGripperSnapshot) {
        const msg: string = this._buildForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyForwardInvalid(o, msg)
        })(msg));
    }

    _buildForwardInvalidMsg(o: VacuumGripperSnapshot): string {
        return "Forward attribute of VacuumGripperSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: VacuumGripperSnapshot) {
        VacuumGripperSnapshotErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: VacuumGripperSnapshot) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: VacuumGripperSnapshot): string {
        return "MachineName attribute of VacuumGripperSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: VacuumGripperSnapshot) {
        VacuumGripperSnapshotErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: VacuumGripperSnapshot) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: VacuumGripperSnapshot): string {
        return "State attribute of VacuumGripperSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: VacuumGripperSnapshot) {
        VacuumGripperSnapshotErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: VacuumGripperSnapshot) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: VacuumGripperSnapshot): string {
        return "Timestamp attribute of VacuumGripperSnapshot with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
VacuumGripperSnapshotErrorCollector["__class"] = "ftdt.VacuumGripperSnapshotErrorCollector";




import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { VacuumGripperSnapshotErrorObserver } from 'ftdt/VacuumGripperSnapshotErrorObserver';

