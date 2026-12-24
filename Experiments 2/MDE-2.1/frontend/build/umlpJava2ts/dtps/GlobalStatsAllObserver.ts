/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class GlobalStatsAllObserver implements GlobalStatsObserver {
    /* Default method injected from dtps.GlobalStatsObserver */
    async maybeNotifySetHealthScore(globalStats: GlobalStats, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetHealthScore(globalStats, oldValue, o);
        }
    }
    /* Default method injected from dtps.GlobalStatsObserver */
    async maybeNotifySetTotalCo2Emissions(globalStats: GlobalStats, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTotalCo2Emissions(globalStats, oldValue, o);
        }
    }
    /* Default method injected from dtps.GlobalStatsObserver */
    async maybeNotifySetTotalEnergyConsumption(globalStats: GlobalStats, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTotalEnergyConsumption(globalStats, oldValue, o);
        }
    }
    /* Default method injected from dtps.GlobalStatsObserver */
    notifyBuild(globalStats: GlobalStats) {
    }
    /* Default method injected from dtps.GlobalStatsObserver */
    maybeNotifyBuild(globalStats: GlobalStats, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(globalStats);
        }
    }
    /*private*/ consumer: (p1: void) => void;

    public constructor(consumer: (p1: void) => void) {
        if (this.consumer === undefined) { this.consumer = null; }
        this.consumer = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(consumer));
    }

    /**
     * 
     * @return {NotificationScope}
     */
    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    /**
     * 
     * @param {GlobalStats} globalStats
     * @param {number} oldValue
     * @param {number} healthScore
     */
    public async notifySetHealthScore(globalStats: GlobalStats, oldValue: number, healthScore: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {GlobalStats} globalStats
     * @param {number} oldValue
     * @param {number} totalCo2Emissions
     */
    public async notifySetTotalCo2Emissions(globalStats: GlobalStats, oldValue: number, totalCo2Emissions: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {GlobalStats} globalStats
     * @param {number} oldValue
     * @param {number} totalEnergyConsumption
     */
    public async notifySetTotalEnergyConsumption(globalStats: GlobalStats, oldValue: number, totalEnergyConsumption: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
GlobalStatsAllObserver["__class"] = "dtps.GlobalStatsAllObserver";
GlobalStatsAllObserver["__interfaces"] = ["dtps.GlobalStatsObserver"];





import { GlobalStatsObserver } from 'dtps/GlobalStatsObserver';


import { GlobalStats } from 'dtps/GlobalStats';

