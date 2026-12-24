/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class GlobalStats implements GemIdentifiable, GemBuildable {
    gemId: number;

    globalStatsObservers: IUMLPList<GlobalStatsObserver>;

    _healthScore: number;

    _totalCo2Emissions: number;

    _totalEnergyConsumption: number;

    constructor() {
        this.gemId = -32;
        this.globalStatsObservers = <any>(new UMLPArrayList());
        if (this._healthScore === undefined) { this._healthScore = null; }
        if (this._totalCo2Emissions === undefined) { this._totalCo2Emissions = null; }
        if (this._totalEnergyConsumption === undefined) { this._totalEnergyConsumption = null; }
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: GlobalStatsObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on GlobalStats with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.globalStatsObservers.add(o);
    }

    public async removeObserver(o: GlobalStatsObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on GlobalStats with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.globalStatsObservers.removeElement(o);
    }

    public async containsObserver(o: GlobalStatsObserver): Promise<boolean> {
        return await this.globalStatsObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>GlobalStats){
            const globalStats: GlobalStats = <GlobalStats>o;
            return (this.getGemId() === globalStats.getGemId()) && (this._healthScore === globalStats.getHealthScore()) && (this._totalCo2Emissions === globalStats.getTotalCo2Emissions()) && (this._totalEnergyConsumption === globalStats.getTotalEnergyConsumption()) && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getHealthScore(): number {
        return this._healthScore;
    }

    public async setHealthScore$java_lang_Integer(_healthScore: number) {
        await this.setHealthScore$java_lang_Integer$umlp_backendrte_common_NotificationScope(_healthScore, NotificationScope.ALL);
    }

    public async setHealthScore$java_lang_Integer$umlp_backendrte_common_NotificationScope(_healthScore: number, scope: NotificationScope) {
        const oldValue: number = this._healthScore;
        this._healthScore = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_healthScore));
        this.setHealthScorePresent(true);
        this.checkHealthScore();
        this.globalStatsObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetHealthScore(<GlobalStats><unknown>this, oldValue, _healthScore, scope)
        })(oldValue));
    }

    public async setHealthScore(_healthScore?: any, scope?: any) {
        if (((typeof _healthScore === 'number') || _healthScore === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setHealthScore$java_lang_Integer$umlp_backendrte_common_NotificationScope(_healthScore, scope);
        } else if (((typeof _healthScore === 'number') || _healthScore === null) && scope === undefined) {
            return <any>await this.setHealthScore$java_lang_Integer(_healthScore);
        } else throw new Error('invalid overload');
    }

    public setHealthScorePresent(val: boolean) {
    }

    public getTotalCo2Emissions(): number {
        return this._totalCo2Emissions;
    }

    public async setTotalCo2Emissions$java_lang_Double(_totalCo2Emissions: number) {
        await this.setTotalCo2Emissions$java_lang_Double$umlp_backendrte_common_NotificationScope(_totalCo2Emissions, NotificationScope.ALL);
    }

    public async setTotalCo2Emissions$java_lang_Double$umlp_backendrte_common_NotificationScope(_totalCo2Emissions: number, scope: NotificationScope) {
        const oldValue: number = this._totalCo2Emissions;
        this._totalCo2Emissions = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_totalCo2Emissions));
        this.setTotalCo2EmissionsPresent(true);
        this.checkTotalCo2Emissions();
        this.globalStatsObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTotalCo2Emissions(<GlobalStats><unknown>this, oldValue, _totalCo2Emissions, scope)
        })(oldValue));
    }

    public async setTotalCo2Emissions(_totalCo2Emissions?: any, scope?: any) {
        if (((typeof _totalCo2Emissions === 'number') || _totalCo2Emissions === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTotalCo2Emissions$java_lang_Double$umlp_backendrte_common_NotificationScope(_totalCo2Emissions, scope);
        } else if (((typeof _totalCo2Emissions === 'number') || _totalCo2Emissions === null) && scope === undefined) {
            return <any>await this.setTotalCo2Emissions$java_lang_Double(_totalCo2Emissions);
        } else throw new Error('invalid overload');
    }

    public setTotalCo2EmissionsPresent(val: boolean) {
    }

    public getTotalEnergyConsumption(): number {
        return this._totalEnergyConsumption;
    }

    public async setTotalEnergyConsumption$java_lang_Double(_totalEnergyConsumption: number) {
        await this.setTotalEnergyConsumption$java_lang_Double$umlp_backendrte_common_NotificationScope(_totalEnergyConsumption, NotificationScope.ALL);
    }

    public async setTotalEnergyConsumption$java_lang_Double$umlp_backendrte_common_NotificationScope(_totalEnergyConsumption: number, scope: NotificationScope) {
        const oldValue: number = this._totalEnergyConsumption;
        this._totalEnergyConsumption = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_totalEnergyConsumption));
        this.setTotalEnergyConsumptionPresent(true);
        this.checkTotalEnergyConsumption();
        this.globalStatsObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTotalEnergyConsumption(<GlobalStats><unknown>this, oldValue, _totalEnergyConsumption, scope)
        })(oldValue));
    }

    public async setTotalEnergyConsumption(_totalEnergyConsumption?: any, scope?: any) {
        if (((typeof _totalEnergyConsumption === 'number') || _totalEnergyConsumption === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTotalEnergyConsumption$java_lang_Double$umlp_backendrte_common_NotificationScope(_totalEnergyConsumption, scope);
        } else if (((typeof _totalEnergyConsumption === 'number') || _totalEnergyConsumption === null) && scope === undefined) {
            return <any>await this.setTotalEnergyConsumption$java_lang_Double(_totalEnergyConsumption);
        } else throw new Error('invalid overload');
    }

    public setTotalEnergyConsumptionPresent(val: boolean) {
    }

    checkHealthScore(): boolean {
        let res: boolean = true;
        if (this._healthScore == null){
            res = false;
            GlobalStatsErrorCollector.reportHealthScoreInvalid(<GlobalStats><unknown>this);
        }
        return res;
    }

    checkTotalCo2Emissions(): boolean {
        let res: boolean = true;
        if (this._totalCo2Emissions == null){
            res = false;
            GlobalStatsErrorCollector.reportTotalCo2EmissionsInvalid(<GlobalStats><unknown>this);
        }
        return res;
    }

    checkTotalEnergyConsumption(): boolean {
        let res: boolean = true;
        if (this._totalEnergyConsumption == null){
            res = false;
            GlobalStatsErrorCollector.reportTotalEnergyConsumptionInvalid(<GlobalStats><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getTotalEnergyConsumptionValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getHealthScoreValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getTotalCo2EmissionsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "GlobalStats";
}
GlobalStats["__class"] = "dtps.GlobalStats";
GlobalStats["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { GlobalStatsErrorCollector } from 'dtps/GlobalStatsErrorCollector';


import { GlobalStatsObserver } from 'dtps/GlobalStatsObserver';

