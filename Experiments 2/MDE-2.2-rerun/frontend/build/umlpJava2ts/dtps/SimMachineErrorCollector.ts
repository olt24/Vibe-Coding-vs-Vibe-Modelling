/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimMachineErrorCollector {
    static instance: SimMachineErrorCollector = null;

    observers: IUMLPList<SimMachineErrorObserver>;

    public static init() {
        SimMachineErrorCollector.instance = new SimMachineErrorCollector();
    }

    public static initMe(errorCollector: SimMachineErrorCollector) {
        SimMachineErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimMachineErrorCollector {
        if (SimMachineErrorCollector.instance == null){
            SimMachineErrorCollector.init();
        }
        return SimMachineErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimMachineErrorObserver) {
        await SimMachineErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimMachineErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimMachineErrorObserver): Promise<boolean> {
        return await SimMachineErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimMachineErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimMachineErrorObserver): Promise<boolean> {
        return await SimMachineErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimMachineErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportNameInvalid(o: SimMachine) {
        SimMachineErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: SimMachine) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: SimMachine): string {
        return "Name attribute of SimMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCurrentStateInvalid(o: SimMachine) {
        SimMachineErrorCollector.getInstance()._reportCurrentStateInvalid(o);
    }

    _reportCurrentStateInvalid(o: SimMachine) {
        const msg: string = this._buildCurrentStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCurrentStateInvalid(o, msg)
        })(msg));
    }

    _buildCurrentStateInvalidMsg(o: SimMachine): string {
        return "CurrentState attribute of SimMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRunningInvalid(o: SimMachine) {
        SimMachineErrorCollector.getInstance()._reportRunningInvalid(o);
    }

    _reportRunningInvalid(o: SimMachine) {
        const msg: string = this._buildRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRunningInvalid(o, msg)
        })(msg));
    }

    _buildRunningInvalidMsg(o: SimMachine): string {
        return "Running attribute of SimMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActionLogInvalid(o: SimMachine) {
        SimMachineErrorCollector.getInstance()._reportActionLogInvalid(o);
    }

    _reportActionLogInvalid(o: SimMachine) {
        const msg: string = this._buildActionLogInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActionLogInvalid(o, msg)
        })(msg));
    }

    _buildActionLogInvalidMsg(o: SimMachine): string {
        return "ActionLog attribute of SimMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConfigInvalid(o: SimMachine) {
        SimMachineErrorCollector.getInstance()._reportConfigInvalid(o);
    }

    _reportConfigInvalid(o: SimMachine) {
        const msg: string = this._buildConfigInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConfigInvalid(o, msg)
        })(msg));
    }

    _buildConfigInvalidMsg(o: SimMachine): string {
        return "Config association of SimMachine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportResultInvalid(o: SimMachine) {
        SimMachineErrorCollector.getInstance()._reportResultInvalid(o);
    }

    _reportResultInvalid(o: SimMachine) {
        const msg: string = this._buildResultInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyResultInvalid(o, msg)
        })(msg));
    }

    _buildResultInvalidMsg(o: SimMachine): string {
        return "Result association of SimMachine with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimMachineErrorCollector["__class"] = "dtps.SimMachineErrorCollector";




import { SimMachine } from 'dtps/SimMachine';


import { SimMachineErrorObserver } from 'dtps/SimMachineErrorObserver';

