/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class GlobalStatsCommandSendingObserver implements GlobalStatsObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {GlobalStats} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetHealthScore(p: GlobalStats, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new GlobalStats_setHealthScore(p.getGemId(), o));
    }

    /**
     * 
     * @param {GlobalStats} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetTotalCo2Emissions(p: GlobalStats, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new GlobalStats_setTotalCo2Emissions(p.getGemId(), o));
    }

    /**
     * 
     * @param {GlobalStats} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetTotalEnergyConsumption(p: GlobalStats, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new GlobalStats_setTotalEnergyConsumption(p.getGemId(), o));
    }

    constructor() {
    }
}
GlobalStatsCommandSendingObserver["__class"] = "dtps.client.GlobalStatsCommandSendingObserver";
GlobalStatsCommandSendingObserver["__interfaces"] = ["dtps.GlobalStatsObserver"];





import { GlobalStats_setTotalEnergyConsumption } from 'dtps/commands/GlobalStats_setTotalEnergyConsumption';


import { GlobalStats_setTotalCo2Emissions } from 'dtps/commands/GlobalStats_setTotalCo2Emissions';


import { GlobalStats_setHealthScore } from 'dtps/commands/GlobalStats_setHealthScore';


import { GlobalStatsObserver } from 'dtps/GlobalStatsObserver';


import { GlobalStats } from 'dtps/GlobalStats';

