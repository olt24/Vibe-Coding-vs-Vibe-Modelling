/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class VacuumGripperDataErrorCollector {
    static instance: VacuumGripperDataErrorCollector = null;

    observers: IUMLPList<VacuumGripperDataErrorObserver>;

    public static init() {
        VacuumGripperDataErrorCollector.instance = new VacuumGripperDataErrorCollector();
    }

    public static initMe(errorCollector: VacuumGripperDataErrorCollector) {
        VacuumGripperDataErrorCollector.instance = errorCollector;
    }

    public static getInstance(): VacuumGripperDataErrorCollector {
        if (VacuumGripperDataErrorCollector.instance == null){
            VacuumGripperDataErrorCollector.init();
        }
        return VacuumGripperDataErrorCollector.instance;
    }

    public static async addErrorObserver(observer: VacuumGripperDataErrorObserver) {
        await VacuumGripperDataErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: VacuumGripperDataErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: VacuumGripperDataErrorObserver): Promise<boolean> {
        return await VacuumGripperDataErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: VacuumGripperDataErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: VacuumGripperDataErrorObserver): Promise<boolean> {
        return await VacuumGripperDataErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: VacuumGripperDataErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportRotationInvalid(o: VacuumGripperData) {
        VacuumGripperDataErrorCollector.getInstance()._reportRotationInvalid(o);
    }

    _reportRotationInvalid(o: VacuumGripperData) {
        const msg: string = this._buildRotationInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRotationInvalid(o, msg)
        })(msg));
    }

    _buildRotationInvalidMsg(o: VacuumGripperData): string {
        return "Rotation attribute of VacuumGripperData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportHeightInvalid(o: VacuumGripperData) {
        VacuumGripperDataErrorCollector.getInstance()._reportHeightInvalid(o);
    }

    _reportHeightInvalid(o: VacuumGripperData) {
        const msg: string = this._buildHeightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyHeightInvalid(o, msg)
        })(msg));
    }

    _buildHeightInvalidMsg(o: VacuumGripperData): string {
        return "Height attribute of VacuumGripperData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportForwardInvalid(o: VacuumGripperData) {
        VacuumGripperDataErrorCollector.getInstance()._reportForwardInvalid(o);
    }

    _reportForwardInvalid(o: VacuumGripperData) {
        const msg: string = this._buildForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyForwardInvalid(o, msg)
        })(msg));
    }

    _buildForwardInvalidMsg(o: VacuumGripperData): string {
        return "Forward attribute of VacuumGripperData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: VacuumGripperData) {
        VacuumGripperDataErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: VacuumGripperData) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: VacuumGripperData): string {
        return "MachineName attribute of VacuumGripperData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: VacuumGripperData) {
        VacuumGripperDataErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: VacuumGripperData) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: VacuumGripperData): string {
        return "State attribute of VacuumGripperData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: VacuumGripperData) {
        VacuumGripperDataErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: VacuumGripperData) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: VacuumGripperData): string {
        return "Timestamp attribute of VacuumGripperData with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
VacuumGripperDataErrorCollector["__class"] = "ftdt.VacuumGripperDataErrorCollector";




import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { VacuumGripperDataErrorObserver } from 'ftdt/VacuumGripperDataErrorObserver';

