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

export class MonitoringMultiProcessing_setConveyorForward extends Command<void> {
    gemId: number;

    conveyorForward: boolean;

    public constructor(gemId: number, conveyorForward: boolean) {
        super("dtps.commands.MonitoringMultiProcessing_setConveyorForward");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.conveyorForward === undefined) { this.conveyorForward = null; }
        this.gemId = gemId;
        this.conveyorForward = conveyorForward;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_conveyorForward to " + this.conveyorForward + " on monitoringMultiProcessing " + this.gemId, LogUtil.getLoggerName());
        const monitoringMultiProcessingOpt: (MonitoringMultiProcessing | null) = await DtpsManager.monitoringMultiProcessingOpt(this.gemId);
        if ((monitoringMultiProcessingOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringMultiProcessingOpt).setConveyorForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.conveyorForward, NotificationScope.LOCAL);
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

    public isConveyorForward(): boolean {
        return this.conveyorForward;
    }
}
MonitoringMultiProcessing_setConveyorForward["__class"] = "dtps.commands.MonitoringMultiProcessing_setConveyorForward";




import { MonitoringMultiProcessingAccessPolicy } from 'dtps/MonitoringMultiProcessingAccessPolicy';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { DtpsManager } from 'dtps/DtpsManager';

