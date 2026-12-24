/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class ScheduleErrorCollector {
    static instance: ScheduleErrorCollector = null;

    observers: IUMLPList<ScheduleErrorObserver>;

    public static init() {
        ScheduleErrorCollector.instance = new ScheduleErrorCollector();
    }

    public static initMe(errorCollector: ScheduleErrorCollector) {
        ScheduleErrorCollector.instance = errorCollector;
    }

    public static getInstance(): ScheduleErrorCollector {
        if (ScheduleErrorCollector.instance == null){
            ScheduleErrorCollector.init();
        }
        return ScheduleErrorCollector.instance;
    }

    public static async addErrorObserver(observer: ScheduleErrorObserver) {
        await ScheduleErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: ScheduleErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: ScheduleErrorObserver): Promise<boolean> {
        return await ScheduleErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: ScheduleErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: ScheduleErrorObserver): Promise<boolean> {
        return await ScheduleErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: ScheduleErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportDescriptionInvalid(o: Schedule) {
        ScheduleErrorCollector.getInstance()._reportDescriptionInvalid(o);
    }

    _reportDescriptionInvalid(o: Schedule) {
        const msg: string = this._buildDescriptionInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDescriptionInvalid(o, msg)
        })(msg));
    }

    _buildDescriptionInvalidMsg(o: Schedule): string {
        return "Description attribute of Schedule with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportMachineInvalid(o: Schedule) {
        ScheduleErrorCollector.getInstance()._reportMachineInvalid(o);
    }

    _reportMachineInvalid(o: Schedule) {
        const msg: string = this._buildMachineInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyMachineInvalid(o, msg)
        })(msg));
    }

    _buildMachineInvalidMsg(o: Schedule): string {
        return "Machine attribute of Schedule with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportDurationInvalid(o: Schedule) {
        ScheduleErrorCollector.getInstance()._reportDurationInvalid(o);
    }

    _reportDurationInvalid(o: Schedule) {
        const msg: string = this._buildDurationInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDurationInvalid(o, msg)
        })(msg));
    }

    _buildDurationInvalidMsg(o: Schedule): string {
        return "Duration attribute of Schedule with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportDurationUnitInvalid(o: Schedule) {
        ScheduleErrorCollector.getInstance()._reportDurationUnitInvalid(o);
    }

    _reportDurationUnitInvalid(o: Schedule) {
        const msg: string = this._buildDurationUnitInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyDurationUnitInvalid(o, msg)
        })(msg));
    }

    _buildDurationUnitInvalidMsg(o: Schedule): string {
        return "DurationUnit attribute of Schedule with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRepeatEveryInvalid(o: Schedule) {
        ScheduleErrorCollector.getInstance()._reportRepeatEveryInvalid(o);
    }

    _reportRepeatEveryInvalid(o: Schedule) {
        const msg: string = this._buildRepeatEveryInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRepeatEveryInvalid(o, msg)
        })(msg));
    }

    _buildRepeatEveryInvalidMsg(o: Schedule): string {
        return "RepeatEvery attribute of Schedule with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportRepeatUnitInvalid(o: Schedule) {
        ScheduleErrorCollector.getInstance()._reportRepeatUnitInvalid(o);
    }

    _reportRepeatUnitInvalid(o: Schedule) {
        const msg: string = this._buildRepeatUnitInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyRepeatUnitInvalid(o, msg)
        })(msg));
    }

    _buildRepeatUnitInvalidMsg(o: Schedule): string {
        return "RepeatUnit attribute of Schedule with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportStartTimeInvalid(o: Schedule) {
        ScheduleErrorCollector.getInstance()._reportStartTimeInvalid(o);
    }

    _reportStartTimeInvalid(o: Schedule) {
        const msg: string = this._buildStartTimeInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyStartTimeInvalid(o, msg)
        })(msg));
    }

    _buildStartTimeInvalidMsg(o: Schedule): string {
        return "StartTime attribute of Schedule with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportExactTimeSpecifiedInvalid(o: Schedule) {
        ScheduleErrorCollector.getInstance()._reportExactTimeSpecifiedInvalid(o);
    }

    _reportExactTimeSpecifiedInvalid(o: Schedule) {
        const msg: string = this._buildExactTimeSpecifiedInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyExactTimeSpecifiedInvalid(o, msg)
        })(msg));
    }

    _buildExactTimeSpecifiedInvalidMsg(o: Schedule): string {
        return "ExactTimeSpecified attribute of Schedule with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportApplyToMonitoringInvalid(o: Schedule) {
        ScheduleErrorCollector.getInstance()._reportApplyToMonitoringInvalid(o);
    }

    _reportApplyToMonitoringInvalid(o: Schedule) {
        const msg: string = this._buildApplyToMonitoringInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyApplyToMonitoringInvalid(o, msg)
        })(msg));
    }

    _buildApplyToMonitoringInvalidMsg(o: Schedule): string {
        return "ApplyToMonitoring attribute of Schedule with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
ScheduleErrorCollector["__class"] = "dtps.ScheduleErrorCollector";




import { Schedule } from 'dtps/Schedule';


import { ScheduleErrorObserver } from 'dtps/ScheduleErrorObserver';

