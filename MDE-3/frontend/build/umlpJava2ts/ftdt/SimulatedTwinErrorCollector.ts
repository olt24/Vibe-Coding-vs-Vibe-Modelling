/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimulatedTwinErrorCollector {
    static instance: SimulatedTwinErrorCollector = null;

    observers: IUMLPList<SimulatedTwinErrorObserver>;

    public static init() {
        SimulatedTwinErrorCollector.instance = new SimulatedTwinErrorCollector();
    }

    public static initMe(errorCollector: SimulatedTwinErrorCollector) {
        SimulatedTwinErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimulatedTwinErrorCollector {
        if (SimulatedTwinErrorCollector.instance == null){
            SimulatedTwinErrorCollector.init();
        }
        return SimulatedTwinErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimulatedTwinErrorObserver) {
        await SimulatedTwinErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimulatedTwinErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimulatedTwinErrorObserver): Promise<boolean> {
        return await SimulatedTwinErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimulatedTwinErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimulatedTwinErrorObserver): Promise<boolean> {
        return await SimulatedTwinErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimulatedTwinErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportMachineNameInvalid(o: SimulatedTwin) {
        SimulatedTwinErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: SimulatedTwin) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: SimulatedTwin): string {
        return "MachineName attribute of SimulatedTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateInvalid(o: SimulatedTwin) {
        SimulatedTwinErrorCollector.getInstance()._reportStateInvalid(o);
    }

    _reportStateInvalid(o: SimulatedTwin) {
        const msg: string = this._buildStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateInvalid(o, msg)
        })(msg));
    }

    _buildStateInvalidMsg(o: SimulatedTwin): string {
        return "State attribute of SimulatedTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStateNameInvalid(o: SimulatedTwin) {
        SimulatedTwinErrorCollector.getInstance()._reportStateNameInvalid(o);
    }

    _reportStateNameInvalid(o: SimulatedTwin) {
        const msg: string = this._buildStateNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStateNameInvalid(o, msg)
        })(msg));
    }

    _buildStateNameInvalidMsg(o: SimulatedTwin): string {
        return "StateName attribute of SimulatedTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportHeatLevelInvalid(o: SimulatedTwin) {
        SimulatedTwinErrorCollector.getInstance()._reportHeatLevelInvalid(o);
    }

    _reportHeatLevelInvalid(o: SimulatedTwin) {
        const msg: string = this._buildHeatLevelInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyHeatLevelInvalid(o, msg)
        })(msg));
    }

    _buildHeatLevelInvalidMsg(o: SimulatedTwin): string {
        return "HeatLevel attribute of SimulatedTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportOverloadPercentInvalid(o: SimulatedTwin) {
        SimulatedTwinErrorCollector.getInstance()._reportOverloadPercentInvalid(o);
    }

    _reportOverloadPercentInvalid(o: SimulatedTwin) {
        const msg: string = this._buildOverloadPercentInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyOverloadPercentInvalid(o, msg)
        })(msg));
    }

    _buildOverloadPercentInvalidMsg(o: SimulatedTwin): string {
        return "OverloadPercent attribute of SimulatedTwin with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportOverheatingCounterInvalid(o: SimulatedTwin) {
        SimulatedTwinErrorCollector.getInstance()._reportOverheatingCounterInvalid(o);
    }

    _reportOverheatingCounterInvalid(o: SimulatedTwin) {
        const msg: string = this._buildOverheatingCounterInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyOverheatingCounterInvalid(o, msg)
        })(msg));
    }

    _buildOverheatingCounterInvalidMsg(o: SimulatedTwin): string {
        return "OverheatingCounter attribute of SimulatedTwin with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimulatedTwinErrorCollector["__class"] = "ftdt.SimulatedTwinErrorCollector";




import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { SimulatedTwinErrorObserver } from 'ftdt/SimulatedTwinErrorObserver';

