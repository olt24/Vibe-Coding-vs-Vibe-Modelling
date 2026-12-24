/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class OptimizationRequestErrorCollector {
    static instance: OptimizationRequestErrorCollector = null;

    observers: IUMLPList<OptimizationRequestErrorObserver>;

    public static init() {
        OptimizationRequestErrorCollector.instance = new OptimizationRequestErrorCollector();
    }

    public static initMe(errorCollector: OptimizationRequestErrorCollector) {
        OptimizationRequestErrorCollector.instance = errorCollector;
    }

    public static getInstance(): OptimizationRequestErrorCollector {
        if (OptimizationRequestErrorCollector.instance == null){
            OptimizationRequestErrorCollector.init();
        }
        return OptimizationRequestErrorCollector.instance;
    }

    public static async addErrorObserver(observer: OptimizationRequestErrorObserver) {
        await OptimizationRequestErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: OptimizationRequestErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: OptimizationRequestErrorObserver): Promise<boolean> {
        return await OptimizationRequestErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: OptimizationRequestErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: OptimizationRequestErrorObserver): Promise<boolean> {
        return await OptimizationRequestErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: OptimizationRequestErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportRunIdInvalid(o: OptimizationRequest) {
        OptimizationRequestErrorCollector.getInstance()._reportRunIdInvalid(o);
    }

    _reportRunIdInvalid(o: OptimizationRequest) {
        const msg: string = this._buildRunIdInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRunIdInvalid(o, msg)
        })(msg));
    }

    _buildRunIdInvalidMsg(o: OptimizationRequest): string {
        return "RunId attribute of OptimizationRequest with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportFixGInvalid(o: OptimizationRequest) {
        OptimizationRequestErrorCollector.getInstance()._reportFixGInvalid(o);
    }

    _reportFixGInvalid(o: OptimizationRequest) {
        const msg: string = this._buildFixGInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyFixGInvalid(o, msg)
        })(msg));
    }

    _buildFixGInvalidMsg(o: OptimizationRequest): string {
        return "FixG attribute of OptimizationRequest with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportFixMSortingLine01Invalid(o: OptimizationRequest) {
        OptimizationRequestErrorCollector.getInstance()._reportFixMSortingLine01Invalid(o);
    }

    _reportFixMSortingLine01Invalid(o: OptimizationRequest) {
        const msg: string = this._buildFixMSortingLine01InvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyFixMSortingLine01Invalid(o, msg)
        })(msg));
    }

    _buildFixMSortingLine01InvalidMsg(o: OptimizationRequest): string {
        return "FixMSortingLine01 attribute of OptimizationRequest with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportFixMVacuumGripper02Invalid(o: OptimizationRequest) {
        OptimizationRequestErrorCollector.getInstance()._reportFixMVacuumGripper02Invalid(o);
    }

    _reportFixMVacuumGripper02Invalid(o: OptimizationRequest) {
        const msg: string = this._buildFixMVacuumGripper02InvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyFixMVacuumGripper02Invalid(o, msg)
        })(msg));
    }

    _buildFixMVacuumGripper02InvalidMsg(o: OptimizationRequest): string {
        return "FixMVacuumGripper02 attribute of OptimizationRequest with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportFixMConveyorBelt01Invalid(o: OptimizationRequest) {
        OptimizationRequestErrorCollector.getInstance()._reportFixMConveyorBelt01Invalid(o);
    }

    _reportFixMConveyorBelt01Invalid(o: OptimizationRequest) {
        const msg: string = this._buildFixMConveyorBelt01InvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyFixMConveyorBelt01Invalid(o, msg)
        })(msg));
    }

    _buildFixMConveyorBelt01InvalidMsg(o: OptimizationRequest): string {
        return "FixMConveyorBelt01 attribute of OptimizationRequest with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportFixMVacuumGripper01Invalid(o: OptimizationRequest) {
        OptimizationRequestErrorCollector.getInstance()._reportFixMVacuumGripper01Invalid(o);
    }

    _reportFixMVacuumGripper01Invalid(o: OptimizationRequest) {
        const msg: string = this._buildFixMVacuumGripper01InvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyFixMVacuumGripper01Invalid(o, msg)
        })(msg));
    }

    _buildFixMVacuumGripper01InvalidMsg(o: OptimizationRequest): string {
        return "FixMVacuumGripper01 attribute of OptimizationRequest with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportFixMMultiProcessing01Invalid(o: OptimizationRequest) {
        OptimizationRequestErrorCollector.getInstance()._reportFixMMultiProcessing01Invalid(o);
    }

    _reportFixMMultiProcessing01Invalid(o: OptimizationRequest) {
        const msg: string = this._buildFixMMultiProcessing01InvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyFixMMultiProcessing01Invalid(o, msg)
        })(msg));
    }

    _buildFixMMultiProcessing01InvalidMsg(o: OptimizationRequest): string {
        return "FixMMultiProcessing01 attribute of OptimizationRequest with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportFixMHighBay01Invalid(o: OptimizationRequest) {
        OptimizationRequestErrorCollector.getInstance()._reportFixMHighBay01Invalid(o);
    }

    _reportFixMHighBay01Invalid(o: OptimizationRequest) {
        const msg: string = this._buildFixMHighBay01InvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyFixMHighBay01Invalid(o, msg)
        })(msg));
    }

    _buildFixMHighBay01InvalidMsg(o: OptimizationRequest): string {
        return "FixMHighBay01 attribute of OptimizationRequest with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportSuggestionsInvalid(o: OptimizationRequest) {
        OptimizationRequestErrorCollector.getInstance()._reportSuggestionsInvalid(o);
    }

    _reportSuggestionsInvalid(o: OptimizationRequest) {
        const msg: string = this._buildSuggestionsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifySuggestionsInvalid(o, msg)
        })(msg));
    }

    _buildSuggestionsInvalidMsg(o: OptimizationRequest): string {
        return "Suggestions association of OptimizationRequest with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
OptimizationRequestErrorCollector["__class"] = "ftdt.OptimizationRequestErrorCollector";




import { OptimizationRequest } from 'ftdt/OptimizationRequest';


import { OptimizationRequestErrorObserver } from 'ftdt/OptimizationRequestErrorObserver';

