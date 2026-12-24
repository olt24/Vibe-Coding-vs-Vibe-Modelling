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

export class Schedule_setRepeatUnit extends Command<void> {
    gemId: number;

    repeatUnit: ScheduleRepeatUnit;

    public constructor(gemId: number, repeatUnit: ScheduleRepeatUnit) {
        super("dtps.commands.Schedule_setRepeatUnit");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.repeatUnit === undefined) { this.repeatUnit = null; }
        this.gemId = gemId;
        this.repeatUnit = repeatUnit;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_repeatUnit to " + this.repeatUnit + " on schedule " + this.gemId, LogUtil.getLoggerName());
        const scheduleOpt: (Schedule | null) = await DtpsManager.scheduleOpt(this.gemId);
        if ((scheduleOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(scheduleOpt).setRepeatUnit$dtps_ScheduleRepeatUnit$umlp_backendrte_common_NotificationScope(this.repeatUnit, NotificationScope.LOCAL);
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

    public getRepeatUnit(): ScheduleRepeatUnit {
        return this.repeatUnit;
    }
}
Schedule_setRepeatUnit["__class"] = "dtps.commands.Schedule_setRepeatUnit";




import { ScheduleRepeatUnit } from 'dtps/ScheduleRepeatUnit';


import { ScheduleAccessPolicy } from 'dtps/ScheduleAccessPolicy';


import { Schedule } from 'dtps/Schedule';


import { DtpsManager } from 'dtps/DtpsManager';

