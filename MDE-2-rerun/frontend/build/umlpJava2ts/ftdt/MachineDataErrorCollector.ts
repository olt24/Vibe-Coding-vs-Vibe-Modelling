/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MachineDataErrorCollector {
    static instance: MachineDataErrorCollector = null;

    observers: IUMLPList<MachineDataErrorObserver>;

    public static init() {
        MachineDataErrorCollector.instance = new MachineDataErrorCollector();
    }

    public static initMe(errorCollector: MachineDataErrorCollector) {
        MachineDataErrorCollector.instance = errorCollector;
    }

    public static getInstance(): MachineDataErrorCollector {
        if (MachineDataErrorCollector.instance == null){
            MachineDataErrorCollector.init();
        }
        return MachineDataErrorCollector.instance;
    }

    public static async addErrorObserver(observer: MachineDataErrorObserver) {
        await MachineDataErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: MachineDataErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: MachineDataErrorObserver): Promise<boolean> {
        return await MachineDataErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: MachineDataErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: MachineDataErrorObserver): Promise<boolean> {
        return await MachineDataErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: MachineDataErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportMachineNameInvalid(o: MachineData) {
        MachineDataErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: MachineData) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: MachineData): string {
        return "MachineName attribute of MachineData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: MachineData) {
        MachineDataErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: MachineData) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: MachineData): string {
        return "State attribute of MachineData with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTimestampInvalid(o: MachineData) {
        MachineDataErrorCollector.getInstance()._reportTimestampInvalid(o);
    }

    _reportTimestampInvalid(o: MachineData) {
        const msg: string = this._buildTimestampInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTimestampInvalid(o, msg)
        })(msg));
    }

    _buildTimestampInvalidMsg(o: MachineData): string {
        return "Timestamp attribute of MachineData with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
MachineDataErrorCollector["__class"] = "ftdt.MachineDataErrorCollector";




import { MachineData } from 'ftdt/MachineData';


import { MachineDataErrorObserver } from 'ftdt/MachineDataErrorObserver';

