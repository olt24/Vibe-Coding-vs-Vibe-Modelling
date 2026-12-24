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

export class MonitoringHighBay_setRegistrationOrder extends Command<void> {
    gemId: number;

    registrationOrder: number;

    public constructor(gemId: number, registrationOrder: number) {
        super("dtps.commands.MonitoringHighBay_setRegistrationOrder");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.registrationOrder === undefined) { this.registrationOrder = null; }
        this.gemId = gemId;
        this.registrationOrder = registrationOrder;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_registrationOrder to " + this.registrationOrder + " on monitoringHighBay " + this.gemId, LogUtil.getLoggerName());
        const monitoringHighBayOpt: (MonitoringHighBay | null) = await DtpsManager.monitoringHighBayOpt(this.gemId);
        if ((monitoringHighBayOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringHighBayOpt).setRegistrationOrder$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.registrationOrder, NotificationScope.LOCAL);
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

    public getRegistrationOrder(): number {
        return this.registrationOrder;
    }
}
MonitoringHighBay_setRegistrationOrder["__class"] = "dtps.commands.MonitoringHighBay_setRegistrationOrder";




import { MonitoringHighBayAccessPolicy } from 'dtps/MonitoringHighBayAccessPolicy';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { DtpsManager } from 'dtps/DtpsManager';

