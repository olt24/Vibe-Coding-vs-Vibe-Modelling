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

export class MonitoringHighBay_setElectricityKwhPerEvent extends Command<void> {
    gemId: number;

    electricityKwhPerEvent: number;

    public constructor(gemId: number, electricityKwhPerEvent: number) {
        super("dtps.commands.MonitoringHighBay_setElectricityKwhPerEvent");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.electricityKwhPerEvent === undefined) { this.electricityKwhPerEvent = null; }
        this.gemId = gemId;
        this.electricityKwhPerEvent = electricityKwhPerEvent;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_electricityKwhPerEvent to " + this.electricityKwhPerEvent + " on monitoringHighBay " + this.gemId, LogUtil.getLoggerName());
        const monitoringHighBayOpt: (MonitoringHighBay | null) = await DtpsManager.monitoringHighBayOpt(this.gemId);
        if ((monitoringHighBayOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringHighBayOpt).setElectricityKwhPerEvent$java_lang_Double$umlp_backendrte_common_NotificationScope(this.electricityKwhPerEvent, NotificationScope.LOCAL);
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

    public getElectricityKwhPerEvent(): number {
        return this.electricityKwhPerEvent;
    }
}
MonitoringHighBay_setElectricityKwhPerEvent["__class"] = "dtps.commands.MonitoringHighBay_setElectricityKwhPerEvent";




import { MonitoringHighBayAccessPolicy } from 'dtps/MonitoringHighBayAccessPolicy';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { DtpsManager } from 'dtps/DtpsManager';

