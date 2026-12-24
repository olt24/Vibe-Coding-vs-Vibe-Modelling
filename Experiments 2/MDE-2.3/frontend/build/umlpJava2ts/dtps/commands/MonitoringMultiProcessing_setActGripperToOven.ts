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

export class MonitoringMultiProcessing_setActGripperToOven extends Command<void> {
    gemId: number;

    actGripperToOven: boolean;

    public constructor(gemId: number, actGripperToOven: boolean) {
        super("dtps.commands.MonitoringMultiProcessing_setActGripperToOven");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.actGripperToOven === undefined) { this.actGripperToOven = null; }
        this.gemId = gemId;
        this.actGripperToOven = actGripperToOven;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_actGripperToOven to " + this.actGripperToOven + " on monitoringMultiProcessing " + this.gemId, LogUtil.getLoggerName());
        const monitoringMultiProcessingOpt: (MonitoringMultiProcessing | null) = await DtpsManager.monitoringMultiProcessingOpt(this.gemId);
        if ((monitoringMultiProcessingOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringMultiProcessingOpt).setActGripperToOven$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.actGripperToOven, NotificationScope.LOCAL);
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

    public isActGripperToOven(): boolean {
        return this.actGripperToOven;
    }
}
MonitoringMultiProcessing_setActGripperToOven["__class"] = "dtps.commands.MonitoringMultiProcessing_setActGripperToOven";




import { MonitoringMultiProcessingAccessPolicy } from 'dtps/MonitoringMultiProcessingAccessPolicy';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { DtpsManager } from 'dtps/DtpsManager';

