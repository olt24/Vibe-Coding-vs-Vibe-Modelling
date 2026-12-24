/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimPackageErrorCollector {
    static instance: SimPackageErrorCollector = null;

    observers: IUMLPList<SimPackageErrorObserver>;

    public static init() {
        SimPackageErrorCollector.instance = new SimPackageErrorCollector();
    }

    public static initMe(errorCollector: SimPackageErrorCollector) {
        SimPackageErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimPackageErrorCollector {
        if (SimPackageErrorCollector.instance == null){
            SimPackageErrorCollector.init();
        }
        return SimPackageErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimPackageErrorObserver) {
        await SimPackageErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimPackageErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimPackageErrorObserver): Promise<boolean> {
        return await SimPackageErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimPackageErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimPackageErrorObserver): Promise<boolean> {
        return await SimPackageErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimPackageErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportPackageIdInvalid(o: SimPackage) {
        SimPackageErrorCollector.getInstance()._reportPackageIdInvalid(o);
    }

    _reportPackageIdInvalid(o: SimPackage) {
        const msg: string = this._buildPackageIdInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyPackageIdInvalid(o, msg)
        })(msg));
    }

    _buildPackageIdInvalidMsg(o: SimPackage): string {
        return "PackageId attribute of SimPackage with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportColourInvalid(o: SimPackage) {
        SimPackageErrorCollector.getInstance()._reportColourInvalid(o);
    }

    _reportColourInvalid(o: SimPackage) {
        const msg: string = this._buildColourInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyColourInvalid(o, msg)
        })(msg));
    }

    _buildColourInvalidMsg(o: SimPackage): string {
        return "Colour attribute of SimPackage with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineNameInvalid(o: SimPackage) {
        SimPackageErrorCollector.getInstance()._reportMachineNameInvalid(o);
    }

    _reportMachineNameInvalid(o: SimPackage) {
        const msg: string = this._buildMachineNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineNameInvalid(o, msg)
        })(msg));
    }

    _buildMachineNameInvalidMsg(o: SimPackage): string {
        return "MachineName attribute of SimPackage with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportProgressPercentInvalid(o: SimPackage) {
        SimPackageErrorCollector.getInstance()._reportProgressPercentInvalid(o);
    }

    _reportProgressPercentInvalid(o: SimPackage) {
        const msg: string = this._buildProgressPercentInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyProgressPercentInvalid(o, msg)
        })(msg));
    }

    _buildProgressPercentInvalidMsg(o: SimPackage): string {
        return "ProgressPercent attribute of SimPackage with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportCompletedInvalid(o: SimPackage) {
        SimPackageErrorCollector.getInstance()._reportCompletedInvalid(o);
    }

    _reportCompletedInvalid(o: SimPackage) {
        const msg: string = this._buildCompletedInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyCompletedInvalid(o, msg)
        })(msg));
    }

    _buildCompletedInvalidMsg(o: SimPackage): string {
        return "Completed attribute of SimPackage with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimPackageErrorCollector["__class"] = "ftdt.SimPackageErrorCollector";




import { SimPackage } from 'ftdt/SimPackage';


import { SimPackageErrorObserver } from 'ftdt/SimPackageErrorObserver';

