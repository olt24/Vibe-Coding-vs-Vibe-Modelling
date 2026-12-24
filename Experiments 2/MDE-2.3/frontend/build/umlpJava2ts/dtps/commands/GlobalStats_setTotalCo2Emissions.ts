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

export class GlobalStats_setTotalCo2Emissions extends Command<void> {
    gemId: number;

    totalCo2Emissions: number;

    public constructor(gemId: number, totalCo2Emissions: number) {
        super("dtps.commands.GlobalStats_setTotalCo2Emissions");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.totalCo2Emissions === undefined) { this.totalCo2Emissions = null; }
        this.gemId = gemId;
        this.totalCo2Emissions = totalCo2Emissions;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_totalCo2Emissions to " + this.totalCo2Emissions + " on globalStats " + this.gemId, LogUtil.getLoggerName());
        const globalStatsOpt: (GlobalStats | null) = await DtpsManager.globalStatsOpt(this.gemId);
        if ((globalStatsOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(globalStatsOpt).setTotalCo2Emissions$java_lang_Double$umlp_backendrte_common_NotificationScope(this.totalCo2Emissions, NotificationScope.LOCAL);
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

    public getTotalCo2Emissions(): number {
        return this.totalCo2Emissions;
    }
}
GlobalStats_setTotalCo2Emissions["__class"] = "dtps.commands.GlobalStats_setTotalCo2Emissions";




import { GlobalStatsAccessPolicy } from 'dtps/GlobalStatsAccessPolicy';


import { GlobalStats } from 'dtps/GlobalStats';


import { DtpsManager } from 'dtps/DtpsManager';

