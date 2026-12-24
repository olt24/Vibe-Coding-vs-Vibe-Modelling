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

export class Schedule_setExactTimeSpecified extends Command<void> {
    gemId: number;

    exactTimeSpecified: boolean;

    public constructor(gemId: number, exactTimeSpecified: boolean) {
        super("dtps.commands.Schedule_setExactTimeSpecified");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.exactTimeSpecified === undefined) { this.exactTimeSpecified = null; }
        this.gemId = gemId;
        this.exactTimeSpecified = exactTimeSpecified;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_exactTimeSpecified to " + this.exactTimeSpecified + " on schedule " + this.gemId, LogUtil.getLoggerName());
        const scheduleOpt: (Schedule | null) = await DtpsManager.scheduleOpt(this.gemId);
        if ((scheduleOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(scheduleOpt).setExactTimeSpecified$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.exactTimeSpecified, NotificationScope.LOCAL);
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

    public isExactTimeSpecified(): boolean {
        return this.exactTimeSpecified;
    }
}
Schedule_setExactTimeSpecified["__class"] = "dtps.commands.Schedule_setExactTimeSpecified";




import { ScheduleAccessPolicy } from 'dtps/ScheduleAccessPolicy';


import { Schedule } from 'dtps/Schedule';


import { DtpsManager } from 'dtps/DtpsManager';

