/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class MonitoringHighBay_setLastMaintenance extends Command<void> {
    gemId: number;

    lastMaintenance: string;

    public constructor(gemId: number, lastMaintenance: string) {
        super("dtps.commands.MonitoringHighBay_setLastMaintenance");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.lastMaintenance === undefined) { this.lastMaintenance = null; }
        this.gemId = gemId;
        this.lastMaintenance = lastMaintenance;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_lastMaintenance to " + this.lastMaintenance + " on monitoringHighBay " + this.gemId, LogUtil.getLoggerName());
        const monitoringHighBayOpt: (MonitoringHighBay | null) = await DtpsManager.monitoringHighBayOpt(this.gemId);
        if ((monitoringHighBayOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringHighBayOpt).setLastMaintenance$java_lang_String$umlp_backendrte_common_NotificationScope(this.lastMaintenance, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringHighBayAccessPolicy = new MonitoringHighBayAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getLastMaintenance(): string {
        return this.lastMaintenance;
    }
}
MonitoringHighBay_setLastMaintenance["__class"] = "dtps.commands.MonitoringHighBay_setLastMaintenance";




import { MonitoringHighBayAccessPolicy } from 'dtps/MonitoringHighBayAccessPolicy';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { DtpsManager } from 'dtps/DtpsManager';

