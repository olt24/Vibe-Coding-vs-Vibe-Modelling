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

export class GlobalStats_setTotalEnergyConsumption extends Command<void> {
    gemId: number;

    totalEnergyConsumption: number;

    public constructor(gemId: number, totalEnergyConsumption: number) {
        super("dtps.commands.GlobalStats_setTotalEnergyConsumption");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.totalEnergyConsumption === undefined) { this.totalEnergyConsumption = null; }
        this.gemId = gemId;
        this.totalEnergyConsumption = totalEnergyConsumption;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_totalEnergyConsumption to " + this.totalEnergyConsumption + " on globalStats " + this.gemId, LogUtil.getLoggerName());
        const globalStatsOpt: (GlobalStats | null) = await DtpsManager.globalStatsOpt(this.gemId);
        if ((globalStatsOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(globalStatsOpt).setTotalEnergyConsumption$java_lang_Double$umlp_backendrte_common_NotificationScope(this.totalEnergyConsumption, NotificationScope.LOCAL);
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

    public getTotalEnergyConsumption(): number {
        return this.totalEnergyConsumption;
    }
}
GlobalStats_setTotalEnergyConsumption["__class"] = "dtps.commands.GlobalStats_setTotalEnergyConsumption";




import { GlobalStatsAccessPolicy } from 'dtps/GlobalStatsAccessPolicy';


import { GlobalStats } from 'dtps/GlobalStats';


import { DtpsManager } from 'dtps/DtpsManager';

