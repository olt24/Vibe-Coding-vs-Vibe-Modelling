/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class VacuumGripperTwinErrorCollector {
    static instance: VacuumGripperTwinErrorCollector = null;

    observers: IUMLPList<VacuumGripperTwinErrorObserver>;

    public static init() {
        VacuumGripperTwinErrorCollector.instance = new VacuumGripperTwinErrorCollector();
    }

    public static initMe(errorCollector: VacuumGripperTwinErrorCollector) {
        VacuumGripperTwinErrorCollector.instance = errorCollector;
    }

    public static getInstance(): VacuumGripperTwinErrorCollector {
        if (VacuumGripperTwinErrorCollector.instance == null){
            VacuumGripperTwinErrorCollector.init();
        }
        return VacuumGripperTwinErrorCollector.instance;
    }

    public static async addErrorObserver(observer: VacuumGripperTwinErrorObserver) {
        await VacuumGripperTwinErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: VacuumGripperTwinErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: VacuumGripperTwinErrorObserver): Promise<boolean> {
        return await VacuumGripperTwinErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: VacuumGripperTwinErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: VacuumGripperTwinErrorObserver): Promise<boolean> {
        return await VacuumGripperTwinErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: VacuumGripperTwinErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportRotationInvalid(o: VacuumGripperTwin) {
        VacuumGripperTwinErrorCollector.getInstance()._reportRotationInvalid(o);
    }

    _reportRotationInvalid(o: VacuumGripperTwin) {
        const msg: string = this._buildRotationInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRotationInvalid(o, msg)
        })(msg));
    }

    _buildRotationInvalidMsg(o: VacuumGripperTwin): string {
        return "Rotation attribute of VacuumGripperTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportHeightInvalid(o: VacuumGripperTwin) {
        VacuumGripperTwinErrorCollector.getInstance()._reportHeightInvalid(o);
    }

    _reportHeightInvalid(o: VacuumGripperTwin) {
        const msg: string = this._buildHeightInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyHeightInvalid(o, msg)
        })(msg));
    }

    _buildHeightInvalidMsg(o: VacuumGripperTwin): string {
        return "Height attribute of VacuumGripperTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportForwardInvalid(o: VacuumGripperTwin) {
        VacuumGripperTwinErrorCollector.getInstance()._reportForwardInvalid(o);
    }

    _reportForwardInvalid(o: VacuumGripperTwin) {
        const msg: string = this._buildForwardInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyForwardInvalid(o, msg)
        })(msg));
    }

    _buildForwardInvalidMsg(o: VacuumGripperTwin): string {
        return "Forward attribute of VacuumGripperTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: VacuumGripperTwin) {
        VacuumGripperTwinErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: VacuumGripperTwin) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: VacuumGripperTwin): string {
        return "MachineName attribute of VacuumGripperTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: VacuumGripperTwin) {
        VacuumGripperTwinErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: VacuumGripperTwin) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: VacuumGripperTwin): string {
        return "State attribute of VacuumGripperTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: VacuumGripperTwin) {
        VacuumGripperTwinErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: VacuumGripperTwin) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: VacuumGripperTwin): string {
        return "Timestamp attribute of VacuumGripperTwin with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
VacuumGripperTwinErrorCollector["__class"] = "ftdt.VacuumGripperTwinErrorCollector";




import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';


import { VacuumGripperTwinErrorObserver } from 'ftdt/VacuumGripperTwinErrorObserver';

