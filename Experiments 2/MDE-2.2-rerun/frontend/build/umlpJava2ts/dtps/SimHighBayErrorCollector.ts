/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimHighBayErrorCollector {
    static instance: SimHighBayErrorCollector = null;

    observers: IUMLPList<SimHighBayErrorObserver>;

    public static init() {
        SimHighBayErrorCollector.instance = new SimHighBayErrorCollector();
    }

    public static initMe(errorCollector: SimHighBayErrorCollector) {
        SimHighBayErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimHighBayErrorCollector {
        if (SimHighBayErrorCollector.instance == null){
            SimHighBayErrorCollector.init();
        }
        return SimHighBayErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimHighBayErrorObserver) {
        await SimHighBayErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimHighBayErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimHighBayErrorObserver): Promise<boolean> {
        return await SimHighBayErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimHighBayErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimHighBayErrorObserver): Promise<boolean> {
        return await SimHighBayErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimHighBayErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportItemOnCantileverInvalid(o: SimHighBay) {
        SimHighBayErrorCollector.getInstance()._reportItemOnCantileverInvalid(o);
    }

    _reportItemOnCantileverInvalid(o: SimHighBay) {
        const msg: string = this._buildItemOnCantileverInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyItemOnCantileverInvalid(o, msg)
        })(msg));
    }

    _buildItemOnCantileverInvalidMsg(o: SimHighBay): string {
        return "ItemOnCantilever attribute of SimHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCranePositionInvalid(o: SimHighBay) {
        SimHighBayErrorCollector.getInstance()._reportCranePositionInvalid(o);
    }

    _reportCranePositionInvalid(o: SimHighBay) {
        const msg: string = this._buildCranePositionInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCranePositionInvalid(o, msg)
        })(msg));
    }

    _buildCranePositionInvalidMsg(o: SimHighBay): string {
        return "CranePosition attribute of SimHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStoredItemsInvalid(o: SimHighBay) {
        SimHighBayErrorCollector.getInstance()._reportStoredItemsInvalid(o);
    }

    _reportStoredItemsInvalid(o: SimHighBay) {
        const msg: string = this._buildStoredItemsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStoredItemsInvalid(o, msg)
        })(msg));
    }

    _buildStoredItemsInvalidMsg(o: SimHighBay): string {
        return "StoredItems attribute of SimHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportNameInvalid(o: SimHighBay) {
        SimHighBayErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: SimHighBay) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: SimHighBay): string {
        return "Name attribute of SimHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCurrentStateInvalid(o: SimHighBay) {
        SimHighBayErrorCollector.getInstance()._reportCurrentStateInvalid(o);
    }

    _reportCurrentStateInvalid(o: SimHighBay) {
        const msg: string = this._buildCurrentStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCurrentStateInvalid(o, msg)
        })(msg));
    }

    _buildCurrentStateInvalidMsg(o: SimHighBay): string {
        return "CurrentState attribute of SimHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRunningInvalid(o: SimHighBay) {
        SimHighBayErrorCollector.getInstance()._reportRunningInvalid(o);
    }

    _reportRunningInvalid(o: SimHighBay) {
        const msg: string = this._buildRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRunningInvalid(o, msg)
        })(msg));
    }

    _buildRunningInvalidMsg(o: SimHighBay): string {
        return "Running attribute of SimHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActionLogInvalid(o: SimHighBay) {
        SimHighBayErrorCollector.getInstance()._reportActionLogInvalid(o);
    }

    _reportActionLogInvalid(o: SimHighBay) {
        const msg: string = this._buildActionLogInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActionLogInvalid(o, msg)
        })(msg));
    }

    _buildActionLogInvalidMsg(o: SimHighBay): string {
        return "ActionLog attribute of SimHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConfigInvalid(o: SimHighBay) {
        SimHighBayErrorCollector.getInstance()._reportConfigInvalid(o);
    }

    _reportConfigInvalid(o: SimHighBay) {
        const msg: string = this._buildConfigInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConfigInvalid(o, msg)
        })(msg));
    }

    _buildConfigInvalidMsg(o: SimHighBay): string {
        return "Config association of SimHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportResultInvalid(o: SimHighBay) {
        SimHighBayErrorCollector.getInstance()._reportResultInvalid(o);
    }

    _reportResultInvalid(o: SimHighBay) {
        const msg: string = this._buildResultInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyResultInvalid(o, msg)
        })(msg));
    }

    _buildResultInvalidMsg(o: SimHighBay): string {
        return "Result association of SimHighBay with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimHighBayErrorCollector["__class"] = "dtps.SimHighBayErrorCollector";




import { SimHighBay } from 'dtps/SimHighBay';


import { SimHighBayErrorObserver } from 'dtps/SimHighBayErrorObserver';

