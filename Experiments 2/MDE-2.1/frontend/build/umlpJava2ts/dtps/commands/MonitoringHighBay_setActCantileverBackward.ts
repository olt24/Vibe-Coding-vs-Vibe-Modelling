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

export class MonitoringHighBay_setActCantileverBackward extends Command<void> {
    gemId: number;

    actCantileverBackward: boolean;

    public constructor(gemId: number, actCantileverBackward: boolean) {
        super("dtps.commands.MonitoringHighBay_setActCantileverBackward");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.actCantileverBackward === undefined) { this.actCantileverBackward = null; }
        this.gemId = gemId;
        this.actCantileverBackward = actCantileverBackward;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_actCantileverBackward to " + this.actCantileverBackward + " on monitoringHighBay " + this.gemId, LogUtil.getLoggerName());
        const monitoringHighBayOpt: (MonitoringHighBay | null) = await DtpsManager.monitoringHighBayOpt(this.gemId);
        if ((monitoringHighBayOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringHighBayOpt).setActCantileverBackward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.actCantileverBackward, NotificationScope.LOCAL);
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

    public isActCantileverBackward(): boolean {
        return this.actCantileverBackward;
    }
}
MonitoringHighBay_setActCantileverBackward["__class"] = "dtps.commands.MonitoringHighBay_setActCantileverBackward";




import { MonitoringHighBayAccessPolicy } from 'dtps/MonitoringHighBayAccessPolicy';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { DtpsManager } from 'dtps/DtpsManager';

