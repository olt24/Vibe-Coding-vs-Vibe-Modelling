/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimSortingLineErrorCollector {
    static instance: SimSortingLineErrorCollector = null;

    observers: IUMLPList<SimSortingLineErrorObserver>;

    public static init() {
        SimSortingLineErrorCollector.instance = new SimSortingLineErrorCollector();
    }

    public static initMe(errorCollector: SimSortingLineErrorCollector) {
        SimSortingLineErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimSortingLineErrorCollector {
        if (SimSortingLineErrorCollector.instance == null){
            SimSortingLineErrorCollector.init();
        }
        return SimSortingLineErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimSortingLineErrorObserver) {
        await SimSortingLineErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimSortingLineErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimSortingLineErrorObserver): Promise<boolean> {
        return await SimSortingLineErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimSortingLineErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimSortingLineErrorObserver): Promise<boolean> {
        return await SimSortingLineErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimSortingLineErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportNameInvalid(o: SimSortingLine) {
        SimSortingLineErrorCollector.getInstance()._reportNameInvalid(o);
    }

    _reportNameInvalid(o: SimSortingLine) {
        const msg: string = this._buildNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNameInvalid(o, msg)
        })(msg));
    }

    _buildNameInvalidMsg(o: SimSortingLine): string {
        return "Name attribute of SimSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCurrentStateInvalid(o: SimSortingLine) {
        SimSortingLineErrorCollector.getInstance()._reportCurrentStateInvalid(o);
    }

    _reportCurrentStateInvalid(o: SimSortingLine) {
        const msg: string = this._buildCurrentStateInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCurrentStateInvalid(o, msg)
        })(msg));
    }

    _buildCurrentStateInvalidMsg(o: SimSortingLine): string {
        return "CurrentState attribute of SimSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRunningInvalid(o: SimSortingLine) {
        SimSortingLineErrorCollector.getInstance()._reportRunningInvalid(o);
    }

    _reportRunningInvalid(o: SimSortingLine) {
        const msg: string = this._buildRunningInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRunningInvalid(o, msg)
        })(msg));
    }

    _buildRunningInvalidMsg(o: SimSortingLine): string {
        return "Running attribute of SimSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportActionLogInvalid(o: SimSortingLine) {
        SimSortingLineErrorCollector.getInstance()._reportActionLogInvalid(o);
    }

    _reportActionLogInvalid(o: SimSortingLine) {
        const msg: string = this._buildActionLogInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyActionLogInvalid(o, msg)
        })(msg));
    }

    _buildActionLogInvalidMsg(o: SimSortingLine): string {
        return "ActionLog attribute of SimSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportConfigInvalid(o: SimSortingLine) {
        SimSortingLineErrorCollector.getInstance()._reportConfigInvalid(o);
    }

    _reportConfigInvalid(o: SimSortingLine) {
        const msg: string = this._buildConfigInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyConfigInvalid(o, msg)
        })(msg));
    }

    _buildConfigInvalidMsg(o: SimSortingLine): string {
        return "Config association of SimSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportResultInvalid(o: SimSortingLine) {
        SimSortingLineErrorCollector.getInstance()._reportResultInvalid(o);
    }

    _reportResultInvalid(o: SimSortingLine) {
        const msg: string = this._buildResultInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyResultInvalid(o, msg)
        })(msg));
    }

    _buildResultInvalidMsg(o: SimSortingLine): string {
        return "Result association of SimSortingLine with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimSortingLineErrorCollector["__class"] = "dtps.SimSortingLineErrorCollector";




import { SimSortingLine } from 'dtps/SimSortingLine';


import { SimSortingLineErrorObserver } from 'dtps/SimSortingLineErrorObserver';

