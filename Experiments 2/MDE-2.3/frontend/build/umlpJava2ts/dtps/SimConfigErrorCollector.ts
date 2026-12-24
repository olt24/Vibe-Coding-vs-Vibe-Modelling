/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class SimConfigErrorCollector {
    static instance: SimConfigErrorCollector = null;

    observers: IUMLPList<SimConfigErrorObserver>;

    public static init() {
        SimConfigErrorCollector.instance = new SimConfigErrorCollector();
    }

    public static initMe(errorCollector: SimConfigErrorCollector) {
        SimConfigErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimConfigErrorCollector {
        if (SimConfigErrorCollector.instance == null){
            SimConfigErrorCollector.init();
        }
        return SimConfigErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimConfigErrorObserver) {
        await SimConfigErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimConfigErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimConfigErrorObserver): Promise<boolean> {
        return await SimConfigErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimConfigErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimConfigErrorObserver): Promise<boolean> {
        return await SimConfigErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimConfigErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportSpeedModifierInvalid(o: SimConfig) {
        SimConfigErrorCollector.getInstance()._reportSpeedModifierInvalid(o);
    }

    _reportSpeedModifierInvalid(o: SimConfig) {
        const msg: string = this._buildSpeedModifierInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySpeedModifierInvalid(o, msg)
        })(msg));
    }

    _buildSpeedModifierInvalidMsg(o: SimConfig): string {
        return "SpeedModifier attribute of SimConfig with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportErrorChanceInvalid(o: SimConfig) {
        SimConfigErrorCollector.getInstance()._reportErrorChanceInvalid(o);
    }

    _reportErrorChanceInvalid(o: SimConfig) {
        const msg: string = this._buildErrorChanceInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyErrorChanceInvalid(o, msg)
        })(msg));
    }

    _buildErrorChanceInvalidMsg(o: SimConfig): string {
        return "ErrorChance attribute of SimConfig with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportNonRecoverableErrorChanceInvalid(o: SimConfig) {
        SimConfigErrorCollector.getInstance()._reportNonRecoverableErrorChanceInvalid(o);
    }

    _reportNonRecoverableErrorChanceInvalid(o: SimConfig) {
        const msg: string = this._buildNonRecoverableErrorChanceInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyNonRecoverableErrorChanceInvalid(o, msg)
        })(msg));
    }

    _buildNonRecoverableErrorChanceInvalidMsg(o: SimConfig): string {
        return "NonRecoverableErrorChance attribute of SimConfig with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMaxRetriesPerPackageInvalid(o: SimConfig) {
        SimConfigErrorCollector.getInstance()._reportMaxRetriesPerPackageInvalid(o);
    }

    _reportMaxRetriesPerPackageInvalid(o: SimConfig) {
        const msg: string = this._buildMaxRetriesPerPackageInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMaxRetriesPerPackageInvalid(o, msg)
        })(msg));
    }

    _buildMaxRetriesPerPackageInvalidMsg(o: SimConfig): string {
        return "MaxRetriesPerPackage attribute of SimConfig with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportErrorRecoveryTimeMsInvalid(o: SimConfig) {
        SimConfigErrorCollector.getInstance()._reportErrorRecoveryTimeMsInvalid(o);
    }

    _reportErrorRecoveryTimeMsInvalid(o: SimConfig) {
        const msg: string = this._buildErrorRecoveryTimeMsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyErrorRecoveryTimeMsInvalid(o, msg)
        })(msg));
    }

    _buildErrorRecoveryTimeMsInvalidMsg(o: SimConfig): string {
        return "ErrorRecoveryTimeMs attribute of SimConfig with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRandomSeedInvalid(o: SimConfig) {
        SimConfigErrorCollector.getInstance()._reportRandomSeedInvalid(o);
    }

    _reportRandomSeedInvalid(o: SimConfig) {
        const msg: string = this._buildRandomSeedInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRandomSeedInvalid(o, msg)
        })(msg));
    }

    _buildRandomSeedInvalidMsg(o: SimConfig): string {
        return "RandomSeed attribute of SimConfig with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRedPackagesCountInvalid(o: SimConfig) {
        SimConfigErrorCollector.getInstance()._reportRedPackagesCountInvalid(o);
    }

    _reportRedPackagesCountInvalid(o: SimConfig) {
        const msg: string = this._buildRedPackagesCountInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRedPackagesCountInvalid(o, msg)
        })(msg));
    }

    _buildRedPackagesCountInvalidMsg(o: SimConfig): string {
        return "RedPackagesCount attribute of SimConfig with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportBluePackagesCountInvalid(o: SimConfig) {
        SimConfigErrorCollector.getInstance()._reportBluePackagesCountInvalid(o);
    }

    _reportBluePackagesCountInvalid(o: SimConfig) {
        const msg: string = this._buildBluePackagesCountInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyBluePackagesCountInvalid(o, msg)
        })(msg));
    }

    _buildBluePackagesCountInvalidMsg(o: SimConfig): string {
        return "BluePackagesCount attribute of SimConfig with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportPackageOrderInvalid(o: SimConfig) {
        SimConfigErrorCollector.getInstance()._reportPackageOrderInvalid(o);
    }

    _reportPackageOrderInvalid(o: SimConfig) {
        const msg: string = this._buildPackageOrderInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyPackageOrderInvalid(o, msg)
        })(msg));
    }

    _buildPackageOrderInvalidMsg(o: SimConfig): string {
        return "PackageOrder attribute of SimConfig with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportVerboseLogInvalid(o: SimConfig) {
        SimConfigErrorCollector.getInstance()._reportVerboseLogInvalid(o);
    }

    _reportVerboseLogInvalid(o: SimConfig) {
        const msg: string = this._buildVerboseLogInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyVerboseLogInvalid(o, msg)
        })(msg));
    }

    _buildVerboseLogInvalidMsg(o: SimConfig): string {
        return "VerboseLog attribute of SimConfig with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportProcessNameInvalid(o: SimConfig) {
        SimConfigErrorCollector.getInstance()._reportProcessNameInvalid(o);
    }

    _reportProcessNameInvalid(o: SimConfig) {
        const msg: string = this._buildProcessNameInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyProcessNameInvalid(o, msg)
        })(msg));
    }

    _buildProcessNameInvalidMsg(o: SimConfig): string {
        return "ProcessName attribute of SimConfig with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimConfigErrorCollector["__class"] = "dtps.SimConfigErrorCollector";




import { SimConfig } from 'dtps/SimConfig';


import { SimConfigErrorObserver } from 'dtps/SimConfigErrorObserver';

