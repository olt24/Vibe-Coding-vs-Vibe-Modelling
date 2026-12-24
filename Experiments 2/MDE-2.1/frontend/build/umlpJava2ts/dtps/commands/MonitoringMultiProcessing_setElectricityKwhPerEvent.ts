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

export class MonitoringMultiProcessing_setElectricityKwhPerEvent extends Command<void> {
    gemId: number;

    electricityKwhPerEvent: number;

    public constructor(gemId: number, electricityKwhPerEvent: number) {
        super("dtps.commands.MonitoringMultiProcessing_setElectricityKwhPerEvent");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.electricityKwhPerEvent === undefined) { this.electricityKwhPerEvent = null; }
        this.gemId = gemId;
        this.electricityKwhPerEvent = electricityKwhPerEvent;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_electricityKwhPerEvent to " + this.electricityKwhPerEvent + " on monitoringMultiProcessing " + this.gemId, LogUtil.getLoggerName());
        const monitoringMultiProcessingOpt: (MonitoringMultiProcessing | null) = await DtpsManager.monitoringMultiProcessingOpt(this.gemId);
        if ((monitoringMultiProcessingOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringMultiProcessingOpt).setElectricityKwhPerEvent$java_lang_Double$umlp_backendrte_common_NotificationScope(this.electricityKwhPerEvent, NotificationScope.LOCAL);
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

    public getElectricityKwhPerEvent(): number {
        return this.electricityKwhPerEvent;
    }
}
MonitoringMultiProcessing_setElectricityKwhPerEvent["__class"] = "dtps.commands.MonitoringMultiProcessing_setElectricityKwhPerEvent";




import { MonitoringMultiProcessingAccessPolicy } from 'dtps/MonitoringMultiProcessingAccessPolicy';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { DtpsManager } from 'dtps/DtpsManager';

