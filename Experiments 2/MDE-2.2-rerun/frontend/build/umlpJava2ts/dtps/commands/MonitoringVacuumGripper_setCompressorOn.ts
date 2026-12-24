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

export class MonitoringVacuumGripper_setCompressorOn extends Command<void> {
    gemId: number;

    compressorOn: boolean;

    public constructor(gemId: number, compressorOn: boolean) {
        super("dtps.commands.MonitoringVacuumGripper_setCompressorOn");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.compressorOn === undefined) { this.compressorOn = null; }
        this.gemId = gemId;
        this.compressorOn = compressorOn;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_compressorOn to " + this.compressorOn + " on monitoringVacuumGripper " + this.gemId, LogUtil.getLoggerName());
        const monitoringVacuumGripperOpt: (MonitoringVacuumGripper | null) = await DtpsManager.monitoringVacuumGripperOpt(this.gemId);
        if ((monitoringVacuumGripperOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringVacuumGripperOpt).setCompressorOn$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.compressorOn, NotificationScope.LOCAL);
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

    public isCompressorOn(): boolean {
        return this.compressorOn;
    }
}
MonitoringVacuumGripper_setCompressorOn["__class"] = "dtps.commands.MonitoringVacuumGripper_setCompressorOn";




import { MonitoringVacuumGripperAccessPolicy } from 'dtps/MonitoringVacuumGripperAccessPolicy';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { DtpsManager } from 'dtps/DtpsManager';

