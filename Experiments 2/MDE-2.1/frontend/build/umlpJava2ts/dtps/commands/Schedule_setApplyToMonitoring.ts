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

export class Schedule_setApplyToMonitoring extends Command<void> {
    gemId: number;

    applyToMonitoring: boolean;

    public constructor(gemId: number, applyToMonitoring: boolean) {
        super("dtps.commands.Schedule_setApplyToMonitoring");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.applyToMonitoring === undefined) { this.applyToMonitoring = null; }
        this.gemId = gemId;
        this.applyToMonitoring = applyToMonitoring;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_applyToMonitoring to " + this.applyToMonitoring + " on schedule " + this.gemId, LogUtil.getLoggerName());
        const scheduleOpt: (Schedule | null) = await DtpsManager.scheduleOpt(this.gemId);
        if ((scheduleOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(scheduleOpt).setApplyToMonitoring$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.applyToMonitoring, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ScheduleAccessPolicy = new ScheduleAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public isApplyToMonitoring(): boolean {
        return this.applyToMonitoring;
    }
}
Schedule_setApplyToMonitoring["__class"] = "dtps.commands.Schedule_setApplyToMonitoring";




import { ScheduleAccessPolicy } from 'dtps/ScheduleAccessPolicy';


import { Schedule } from 'dtps/Schedule';


import { DtpsManager } from 'dtps/DtpsManager';

