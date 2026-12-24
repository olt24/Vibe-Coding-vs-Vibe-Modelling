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

export class MonitoringSortingLine_setRegistrationOrder extends Command<void> {
    gemId: number;

    registrationOrder: number;

    public constructor(gemId: number, registrationOrder: number) {
        super("dtps.commands.MonitoringSortingLine_setRegistrationOrder");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.registrationOrder === undefined) { this.registrationOrder = null; }
        this.gemId = gemId;
        this.registrationOrder = registrationOrder;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_registrationOrder to " + this.registrationOrder + " on monitoringSortingLine " + this.gemId, LogUtil.getLoggerName());
        const monitoringSortingLineOpt: (MonitoringSortingLine | null) = await DtpsManager.monitoringSortingLineOpt(this.gemId);
        if ((monitoringSortingLineOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringSortingLineOpt).setRegistrationOrder$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.registrationOrder, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringSortingLineAccessPolicy = new MonitoringSortingLineAccessPolicy();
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
MonitoringSortingLine_setRegistrationOrder["__class"] = "dtps.commands.MonitoringSortingLine_setRegistrationOrder";




import { MonitoringSortingLineAccessPolicy } from 'dtps/MonitoringSortingLineAccessPolicy';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { DtpsManager } from 'dtps/DtpsManager';

