/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class GlobalStats_setHealthScore extends Command<void> {
    gemId: number;

    healthScore: number;

    public constructor(gemId: number, healthScore: number) {
        super("dtps.commands.GlobalStats_setHealthScore");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.healthScore === undefined) { this.healthScore = null; }
        this.gemId = gemId;
        this.healthScore = healthScore;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_healthScore to " + this.healthScore + " on globalStats " + this.gemId, LogUtil.getLoggerName());
        const globalStatsOpt: (GlobalStats | null) = await DtpsManager.globalStatsOpt(this.gemId);
        if ((globalStatsOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(globalStatsOpt).setHealthScore$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.healthScore, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: GlobalStatsAccessPolicy = new GlobalStatsAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getHealthScore(): number {
        return this.healthScore;
    }
}
GlobalStats_setHealthScore["__class"] = "dtps.commands.GlobalStats_setHealthScore";




import { GlobalStatsAccessPolicy } from 'dtps/GlobalStatsAccessPolicy';


import { GlobalStats } from 'dtps/GlobalStats';


import { DtpsManager } from 'dtps/DtpsManager';

