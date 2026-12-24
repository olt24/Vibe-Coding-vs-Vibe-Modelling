/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimConveyorBeltErrorCollector {
    static instance: SimConveyorBeltErrorCollector = null;

    observers: IUMLPList<SimConveyorBeltErrorObserver>;

    public static init() {
        SimConveyorBeltErrorCollector.instance = new SimConveyorBeltErrorCollector();
    }

    public static initMe(errorCollector: SimConveyorBeltErrorCollector) {
        SimConveyorBeltErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimConveyorBeltErrorCollector {
        if (SimConveyorBeltErrorCollector.instance == null){
            SimConveyorBeltErrorCollector.init();
        }
        return SimConveyorBeltErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimConveyorBeltErrorObserver) {
        await SimConveyorBeltErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimConveyorBeltErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimConveyorBeltErrorObserver): Promise<boolean> {
        return await SimConveyorBeltErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimConveyorBeltErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimConveyorBeltErrorObserver): Promise<boolean> {
        return await SimConveyorBeltErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimConveyorBeltErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportNameInvalid(o: SimConveyorBelt) {
        SimConveyorBeltErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: SimConveyorBelt) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: SimConveyorBelt): string {
        return "Name attribute of SimConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCurrentStateInvalid(o: SimConveyorBelt) {
        SimConveyorBeltErrorCollector.getInstance()._reportCurrentStateInvalid(o);
    }

    _reportCurrentStateInvalid(o: SimConveyorBelt) {
        const msg: string = this._buildCurrentStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCurrentStateInvalid(o, msg)
        })(msg));
    }

    _buildCurrentStateInvalidMsg(o: SimConveyorBelt): string {
        return "CurrentState attribute of SimConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRunningInvalid(o: SimConveyorBelt) {
        SimConveyorBeltErrorCollector.getInstance()._reportRunningInvalid(o);
    }

    _reportRunningInvalid(o: SimConveyorBelt) {
        const msg: string = this._buildRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRunningInvalid(o, msg)
        })(msg));
    }

    _buildRunningInvalidMsg(o: SimConveyorBelt): string {
        return "Running attribute of SimConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActionLogInvalid(o: SimConveyorBelt) {
        SimConveyorBeltErrorCollector.getInstance()._reportActionLogInvalid(o);
    }

    _reportActionLogInvalid(o: SimConveyorBelt) {
        const msg: string = this._buildActionLogInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActionLogInvalid(o, msg)
        })(msg));
    }

    _buildActionLogInvalidMsg(o: SimConveyorBelt): string {
        return "ActionLog attribute of SimConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConfigInvalid(o: SimConveyorBelt) {
        SimConveyorBeltErrorCollector.getInstance()._reportConfigInvalid(o);
    }

    _reportConfigInvalid(o: SimConveyorBelt) {
        const msg: string = this._buildConfigInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConfigInvalid(o, msg)
        })(msg));
    }

    _buildConfigInvalidMsg(o: SimConveyorBelt): string {
        return "Config association of SimConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportResultInvalid(o: SimConveyorBelt) {
        SimConveyorBeltErrorCollector.getInstance()._reportResultInvalid(o);
    }

    _reportResultInvalid(o: SimConveyorBelt) {
        const msg: string = this._buildResultInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyResultInvalid(o, msg)
        })(msg));
    }

    _buildResultInvalidMsg(o: SimConveyorBelt): string {
        return "Result association of SimConveyorBelt with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimConveyorBeltErrorCollector["__class"] = "dtps.SimConveyorBeltErrorCollector";




import { SimConveyorBelt } from 'dtps/SimConveyorBelt';


import { SimConveyorBeltErrorObserver } from 'dtps/SimConveyorBeltErrorObserver';

