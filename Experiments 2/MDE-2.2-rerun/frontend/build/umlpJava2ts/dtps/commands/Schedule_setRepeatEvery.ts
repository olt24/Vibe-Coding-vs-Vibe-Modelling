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

export class Schedule_setRepeatEvery extends Command<void> {
    gemId: number;

    repeatEvery: number;

    public constructor(gemId: number, repeatEvery: number) {
        super("dtps.commands.Schedule_setRepeatEvery");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.repeatEvery === undefined) { this.repeatEvery = null; }
        this.gemId = gemId;
        this.repeatEvery = repeatEvery;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_repeatEvery to " + this.repeatEvery + " on schedule " + this.gemId, LogUtil.getLoggerName());
        const scheduleOpt: (Schedule | null) = await DtpsManager.scheduleOpt(this.gemId);
        if ((scheduleOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(scheduleOpt).setRepeatEvery$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.repeatEvery, NotificationScope.LOCAL);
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

    public getRepeatEvery(): number {
        return this.repeatEvery;
    }
}
Schedule_setRepeatEvery["__class"] = "dtps.commands.Schedule_setRepeatEvery";




import { ScheduleAccessPolicy } from 'dtps/ScheduleAccessPolicy';


import { Schedule } from 'dtps/Schedule';


import { DtpsManager } from 'dtps/DtpsManager';

