/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class GlobalStatsErrorCollector {
    static instance: GlobalStatsErrorCollector = null;

    observers: IUMLPList<GlobalStatsErrorObserver>;

    public static init() {
        GlobalStatsErrorCollector.instance = new GlobalStatsErrorCollector();
    }

    public static initMe(errorCollector: GlobalStatsErrorCollector) {
        GlobalStatsErrorCollector.instance = errorCollector;
    }

    public static getInstance(): GlobalStatsErrorCollector {
        if (GlobalStatsErrorCollector.instance == null){
            GlobalStatsErrorCollector.init();
        }
        return GlobalStatsErrorCollector.instance;
    }

    public static async addErrorObserver(observer: GlobalStatsErrorObserver) {
        await GlobalStatsErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: GlobalStatsErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: GlobalStatsErrorObserver): Promise<boolean> {
        return await GlobalStatsErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: GlobalStatsErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: GlobalStatsErrorObserver): Promise<boolean> {
        return await GlobalStatsErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: GlobalStatsErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportHealthScoreInvalid(o: GlobalStats) {
        GlobalStatsErrorCollector.getInstance()._reportHealthScoreInvalid(o);
    }

    _reportHealthScoreInvalid(o: GlobalStats) {
        const msg: string = this._buildHealthScoreInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyHealthScoreInvalid(o, msg)
        })(msg));
    }

    _buildHealthScoreInvalidMsg(o: GlobalStats): string {
        return "HealthScore attribute of GlobalStats with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTotalCo2EmissionsInvalid(o: GlobalStats) {
        GlobalStatsErrorCollector.getInstance()._reportTotalCo2EmissionsInvalid(o);
    }

    _reportTotalCo2EmissionsInvalid(o: GlobalStats) {
        const msg: string = this._buildTotalCo2EmissionsInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTotalCo2EmissionsInvalid(o, msg)
        })(msg));
    }

    _buildTotalCo2EmissionsInvalidMsg(o: GlobalStats): string {
        return "TotalCo2Emissions attribute of GlobalStats with gemId " + o.getGemId() + " is invalid!";
    }

    public static reportTotalEnergyConsumptionInvalid(o: GlobalStats) {
        GlobalStatsErrorCollector.getInstance()._reportTotalEnergyConsumptionInvalid(o);
    }

    _reportTotalEnergyConsumptionInvalid(o: GlobalStats) {
        const msg: string = this._buildTotalEnergyConsumptionInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyTotalEnergyConsumptionInvalid(o, msg)
        })(msg));
    }

    _buildTotalEnergyConsumptionInvalidMsg(o: GlobalStats): string {
        return "TotalEnergyConsumption attribute of GlobalStats with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
GlobalStatsErrorCollector["__class"] = "dtps.GlobalStatsErrorCollector";




import { GlobalStats } from 'dtps/GlobalStats';


import { GlobalStatsErrorObserver } from 'dtps/GlobalStatsErrorObserver';

