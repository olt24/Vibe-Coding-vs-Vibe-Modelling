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

export class ActivitySample_setRunning extends Command<void> {
    gemId: number;

    running: boolean;

    public constructor(gemId: number, running: boolean) {
        super("ftdt.commands.ActivitySample_setRunning");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.running === undefined) { this.running = null; }
        this.gemId = gemId;
        this.running = running;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_running to " + this.running + " on activitySample " + this.gemId, LogUtil.getLoggerName());
        const activitySampleOpt: (ActivitySample | null) = await FtdtManager.activitySampleOpt(this.gemId);
        if ((activitySampleOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(activitySampleOpt).setRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.running, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ActivitySampleAccessPolicy = new ActivitySampleAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public isRunning(): boolean {
        return this.running;
    }
}
ActivitySample_setRunning["__class"] = "ftdt.commands.ActivitySample_setRunning";




import { FtdtManager } from 'ftdt/FtdtManager';


import { ActivitySampleAccessPolicy } from 'ftdt/ActivitySampleAccessPolicy';


import { ActivitySample } from 'ftdt/ActivitySample';

