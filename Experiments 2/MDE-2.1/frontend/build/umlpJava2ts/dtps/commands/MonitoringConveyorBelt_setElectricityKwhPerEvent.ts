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

export class MonitoringConveyorBelt_setElectricityKwhPerEvent extends Command<void> {
    gemId: number;

    electricityKwhPerEvent: number;

    public constructor(gemId: number, electricityKwhPerEvent: number) {
        super("dtps.commands.MonitoringConveyorBelt_setElectricityKwhPerEvent");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.electricityKwhPerEvent === undefined) { this.electricityKwhPerEvent = null; }
        this.gemId = gemId;
        this.electricityKwhPerEvent = electricityKwhPerEvent;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_electricityKwhPerEvent to " + this.electricityKwhPerEvent + " on monitoringConveyorBelt " + this.gemId, LogUtil.getLoggerName());
        const monitoringConveyorBeltOpt: (MonitoringConveyorBelt | null) = await DtpsManager.monitoringConveyorBeltOpt(this.gemId);
        if ((monitoringConveyorBeltOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringConveyorBeltOpt).setElectricityKwhPerEvent$java_lang_Double$umlp_backendrte_common_NotificationScope(this.electricityKwhPerEvent, NotificationScope.LOCAL);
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

    public getElectricityKwhPerEvent(): number {
        return this.electricityKwhPerEvent;
    }
}
MonitoringConveyorBelt_setElectricityKwhPerEvent["__class"] = "dtps.commands.MonitoringConveyorBelt_setElectricityKwhPerEvent";




import { MonitoringConveyorBeltAccessPolicy } from 'dtps/MonitoringConveyorBeltAccessPolicy';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { DtpsManager } from 'dtps/DtpsManager';

