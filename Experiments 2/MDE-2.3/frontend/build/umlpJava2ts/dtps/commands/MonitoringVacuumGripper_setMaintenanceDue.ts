/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_setMaintenanceDue extends Command<void> {
    gemId: number;

    maintenanceDue: string;

    public constructor(gemId: number, maintenanceDue: string) {
        super("dtps.commands.MonitoringVacuumGripper_setMaintenanceDue");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.maintenanceDue === undefined) { this.maintenanceDue = null; }
        this.gemId = gemId;
        this.maintenanceDue = maintenanceDue;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_maintenanceDue to " + this.maintenanceDue + " on monitoringVacuumGripper " + this.gemId, LogUtil.getLoggerName());
        const monitoringVacuumGripperOpt: (MonitoringVacuumGripper | null) = await DtpsManager.monitoringVacuumGripperOpt(this.gemId);
        if ((monitoringVacuumGripperOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringVacuumGripperOpt).setMaintenanceDue$java_lang_String$umlp_backendrte_common_NotificationScope(this.maintenanceDue, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringVacuumGripperAccessPolicy = new MonitoringVacuumGripperAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getMaintenanceDue(): string {
        return this.maintenanceDue;
    }
}
MonitoringVacuumGripper_setMaintenanceDue["__class"] = "dtps.commands.MonitoringVacuumGripper_setMaintenanceDue";




import { MonitoringVacuumGripperAccessPolicy } from 'dtps/MonitoringVacuumGripperAccessPolicy';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { DtpsManager } from 'dtps/DtpsManager';

