/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimVacuumGripperErrorCollector {
    static instance: SimVacuumGripperErrorCollector = null;

    observers: IUMLPList<SimVacuumGripperErrorObserver>;

    public static init() {
        SimVacuumGripperErrorCollector.instance = new SimVacuumGripperErrorCollector();
    }

    public static initMe(errorCollector: SimVacuumGripperErrorCollector) {
        SimVacuumGripperErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimVacuumGripperErrorCollector {
        if (SimVacuumGripperErrorCollector.instance == null){
            SimVacuumGripperErrorCollector.init();
        }
        return SimVacuumGripperErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimVacuumGripperErrorObserver) {
        await SimVacuumGripperErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimVacuumGripperErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimVacuumGripperErrorObserver): Promise<boolean> {
        return await SimVacuumGripperErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimVacuumGripperErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimVacuumGripperErrorObserver): Promise<boolean> {
        return await SimVacuumGripperErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimVacuumGripperErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportItemGrabbedInvalid(o: SimVacuumGripper) {
        SimVacuumGripperErrorCollector.getInstance()._reportItemGrabbedInvalid(o);
    }

    _reportItemGrabbedInvalid(o: SimVacuumGripper) {
        const msg: string = this._buildItemGrabbedInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyItemGrabbedInvalid(o, msg)
        })(msg));
    }

    _buildItemGrabbedInvalidMsg(o: SimVacuumGripper): string {
        return "ItemGrabbed attribute of SimVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportNameInvalid(o: SimVacuumGripper) {
        SimVacuumGripperErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: SimVacuumGripper) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: SimVacuumGripper): string {
        return "Name attribute of SimVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCurrentStateInvalid(o: SimVacuumGripper) {
        SimVacuumGripperErrorCollector.getInstance()._reportCurrentStateInvalid(o);
    }

    _reportCurrentStateInvalid(o: SimVacuumGripper) {
        const msg: string = this._buildCurrentStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCurrentStateInvalid(o, msg)
        })(msg));
    }

    _buildCurrentStateInvalidMsg(o: SimVacuumGripper): string {
        return "CurrentState attribute of SimVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRunningInvalid(o: SimVacuumGripper) {
        SimVacuumGripperErrorCollector.getInstance()._reportRunningInvalid(o);
    }

    _reportRunningInvalid(o: SimVacuumGripper) {
        const msg: string = this._buildRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRunningInvalid(o, msg)
        })(msg));
    }

    _buildRunningInvalidMsg(o: SimVacuumGripper): string {
        return "Running attribute of SimVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActionLogInvalid(o: SimVacuumGripper) {
        SimVacuumGripperErrorCollector.getInstance()._reportActionLogInvalid(o);
    }

    _reportActionLogInvalid(o: SimVacuumGripper) {
        const msg: string = this._buildActionLogInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActionLogInvalid(o, msg)
        })(msg));
    }

    _buildActionLogInvalidMsg(o: SimVacuumGripper): string {
        return "ActionLog attribute of SimVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConfigInvalid(o: SimVacuumGripper) {
        SimVacuumGripperErrorCollector.getInstance()._reportConfigInvalid(o);
    }

    _reportConfigInvalid(o: SimVacuumGripper) {
        const msg: string = this._buildConfigInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConfigInvalid(o, msg)
        })(msg));
    }

    _buildConfigInvalidMsg(o: SimVacuumGripper): string {
        return "Config association of SimVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportResultInvalid(o: SimVacuumGripper) {
        SimVacuumGripperErrorCollector.getInstance()._reportResultInvalid(o);
    }

    _reportResultInvalid(o: SimVacuumGripper) {
        const msg: string = this._buildResultInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyResultInvalid(o, msg)
        })(msg));
    }

    _buildResultInvalidMsg(o: SimVacuumGripper): string {
        return "Result association of SimVacuumGripper with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimVacuumGripperErrorCollector["__class"] = "dtps.SimVacuumGripperErrorCollector";




import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { SimVacuumGripperErrorObserver } from 'dtps/SimVacuumGripperErrorObserver';

