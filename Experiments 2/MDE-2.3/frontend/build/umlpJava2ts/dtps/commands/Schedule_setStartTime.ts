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

export class Schedule_setStartTime extends Command<void> {
    gemId: number;

    startTime: string;

    public constructor(gemId: number, startTime: string) {
        super("dtps.commands.Schedule_setStartTime");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.startTime === undefined) { this.startTime = null; }
        this.gemId = gemId;
        this.startTime = startTime;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_startTime to " + this.startTime + " on schedule " + this.gemId, LogUtil.getLoggerName());
        const scheduleOpt: (Schedule | null) = await DtpsManager.scheduleOpt(this.gemId);
        if ((scheduleOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(scheduleOpt).setStartTime$java_lang_String$umlp_backendrte_common_NotificationScope(this.startTime, NotificationScope.LOCAL);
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

    public getStartTime(): string {
        return this.startTime;
    }
}
Schedule_setStartTime["__class"] = "dtps.commands.Schedule_setStartTime";




import { ScheduleAccessPolicy } from 'dtps/ScheduleAccessPolicy';


import { Schedule } from 'dtps/Schedule';


import { DtpsManager } from 'dtps/DtpsManager';

