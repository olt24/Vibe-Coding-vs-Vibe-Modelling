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

export class MonitoringMultiProcessing_setRegistrationOrder extends Command<void> {
    gemId: number;

    registrationOrder: number;

    public constructor(gemId: number, registrationOrder: number) {
        super("dtps.commands.MonitoringMultiProcessing_setRegistrationOrder");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.registrationOrder === undefined) { this.registrationOrder = null; }
        this.gemId = gemId;
        this.registrationOrder = registrationOrder;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_registrationOrder to " + this.registrationOrder + " on monitoringMultiProcessing " + this.gemId, LogUtil.getLoggerName());
        const monitoringMultiProcessingOpt: (MonitoringMultiProcessing | null) = await DtpsManager.monitoringMultiProcessingOpt(this.gemId);
        if ((monitoringMultiProcessingOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringMultiProcessingOpt).setRegistrationOrder$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.registrationOrder, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringMultiProcessingAccessPolicy = new MonitoringMultiProcessingAccessPolicy();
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
MonitoringMultiProcessing_setRegistrationOrder["__class"] = "dtps.commands.MonitoringMultiProcessing_setRegistrationOrder";




import { MonitoringMultiProcessingAccessPolicy } from 'dtps/MonitoringMultiProcessingAccessPolicy';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { DtpsManager } from 'dtps/DtpsManager';

