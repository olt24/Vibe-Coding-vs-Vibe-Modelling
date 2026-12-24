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

export class MonitoringConveyorBelt_setCo2PerEvent extends Command<void> {
    gemId: number;

    co2PerEvent: number;

    public constructor(gemId: number, co2PerEvent: number) {
        super("dtps.commands.MonitoringConveyorBelt_setCo2PerEvent");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.co2PerEvent === undefined) { this.co2PerEvent = null; }
        this.gemId = gemId;
        this.co2PerEvent = co2PerEvent;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_co2PerEvent to " + this.co2PerEvent + " on monitoringConveyorBelt " + this.gemId, LogUtil.getLoggerName());
        const monitoringConveyorBeltOpt: (MonitoringConveyorBelt | null) = await DtpsManager.monitoringConveyorBeltOpt(this.gemId);
        if ((monitoringConveyorBeltOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringConveyorBeltOpt).setCo2PerEvent$java_lang_Double$umlp_backendrte_common_NotificationScope(this.co2PerEvent, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringConveyorBeltAccessPolicy = new MonitoringConveyorBeltAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getCo2PerEvent(): number {
        return this.co2PerEvent;
    }
}
MonitoringConveyorBelt_setCo2PerEvent["__class"] = "dtps.commands.MonitoringConveyorBelt_setCo2PerEvent";




import { MonitoringConveyorBeltAccessPolicy } from 'dtps/MonitoringConveyorBeltAccessPolicy';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { DtpsManager } from 'dtps/DtpsManager';

