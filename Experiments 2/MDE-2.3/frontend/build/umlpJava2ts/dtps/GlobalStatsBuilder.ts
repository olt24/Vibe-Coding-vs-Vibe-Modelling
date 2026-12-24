/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { GlobalStats } from 'dtps/GlobalStats';

export class GlobalStatsBuilder extends GlobalStats {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: GlobalStatsBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <GlobalStatsBuilder><unknown>this;
        this.gemId = gemId;
    }

    public isBuildFinished(): boolean {
        return this.buildFinished;
    }

    public setBuildFinished(buildFinished: boolean) {
        this.buildFinished = buildFinished;
    }

    public isINTERNAL_deser_mode(): boolean {
        return this.INTERNAL_deser_mode;
    }

    public setINTERNAL_deser_mode(INTERNAL_deser_mode: boolean) {
        this.INTERNAL_deser_mode = INTERNAL_deser_mode;
    }

    public healthScore(healthScore: number): GlobalStatsBuilder {
        this._healthScore = healthScore;
        return this.realBuilder;
    }

    checkHealthScorePresent(): boolean {
        if (this._healthScore == null){
            GlobalStatsErrorCollector.reportHealthScoreInvalid(this);
        }
        return this._healthScore != null;
    }

    public totalCo2Emissions(totalCo2Emissions: number): GlobalStatsBuilder {
        this._totalCo2Emissions = totalCo2Emissions;
        return this.realBuilder;
    }

    checkTotalCo2EmissionsPresent(): boolean {
        if (this._totalCo2Emissions == null){
            GlobalStatsErrorCollector.reportTotalCo2EmissionsInvalid(this);
        }
        return this._totalCo2Emissions != null;
    }

    public totalEnergyConsumption(totalEnergyConsumption: number): GlobalStatsBuilder {
        this._totalEnergyConsumption = totalEnergyConsumption;
        return this.realBuilder;
    }

    checkTotalEnergyConsumptionPresent(): boolean {
        if (this._totalEnergyConsumption == null){
            GlobalStatsErrorCollector.reportTotalEnergyConsumptionInvalid(this);
        }
        return this._totalEnergyConsumption != null;
    }

    public async build(): Promise<(GlobalStats | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addGlobalStats(this);
            }
            this.globalStatsObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkHealthScorePresent() && this.checkHealthScore()), (this.checkTotalCo2EmissionsPresent() && this.checkTotalCo2Emissions())), (this.checkTotalEnergyConsumptionPresent() && this.checkTotalEnergyConsumption()));
    }
    public  __className: string = "GlobalStats";
}
GlobalStatsBuilder["__class"] = "dtps.GlobalStatsBuilder";
GlobalStatsBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { GlobalStatsErrorCollector } from 'dtps/GlobalStatsErrorCollector';

