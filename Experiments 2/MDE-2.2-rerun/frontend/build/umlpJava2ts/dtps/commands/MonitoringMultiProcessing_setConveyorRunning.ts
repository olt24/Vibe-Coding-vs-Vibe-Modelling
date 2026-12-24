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

export class MonitoringMultiProcessing_setConveyorRunning extends Command<void> {
    gemId: number;

    conveyorRunning: boolean;

    public constructor(gemId: number, conveyorRunning: boolean) {
        super("dtps.commands.MonitoringMultiProcessing_setConveyorRunning");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.conveyorRunning === undefined) { this.conveyorRunning = null; }
        this.gemId = gemId;
        this.conveyorRunning = conveyorRunning;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_conveyorRunning to " + this.conveyorRunning + " on monitoringMultiProcessing " + this.gemId, LogUtil.getLoggerName());
        const monitoringMultiProcessingOpt: (MonitoringMultiProcessing | null) = await DtpsManager.monitoringMultiProcessingOpt(this.gemId);
        if ((monitoringMultiProcessingOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringMultiProcessingOpt).setConveyorRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.conveyorRunning, NotificationScope.LOCAL);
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

    public isConveyorRunning(): boolean {
        return this.conveyorRunning;
    }
}
MonitoringMultiProcessing_setConveyorRunning["__class"] = "dtps.commands.MonitoringMultiProcessing_setConveyorRunning";




import { MonitoringMultiProcessingAccessPolicy } from 'dtps/MonitoringMultiProcessingAccessPolicy';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { DtpsManager } from 'dtps/DtpsManager';

