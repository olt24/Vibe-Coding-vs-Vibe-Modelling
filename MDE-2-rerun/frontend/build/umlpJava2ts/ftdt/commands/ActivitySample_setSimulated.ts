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

export class ActivitySample_setSimulated extends Command<void> {
    gemId: number;

    simulated: boolean;

    public constructor(gemId: number, simulated: boolean) {
        super("ftdt.commands.ActivitySample_setSimulated");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.simulated === undefined) { this.simulated = null; }
        this.gemId = gemId;
        this.simulated = simulated;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_simulated to " + this.simulated + " on activitySample " + this.gemId, LogUtil.getLoggerName());
        const activitySampleOpt: (ActivitySample | null) = await FtdtManager.activitySampleOpt(this.gemId);
        if ((activitySampleOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(activitySampleOpt).setSimulated$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.simulated, NotificationScope.LOCAL);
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

    public isSimulated(): boolean {
        return this.simulated;
    }
}
ActivitySample_setSimulated["__class"] = "ftdt.commands.ActivitySample_setSimulated";




import { FtdtManager } from 'ftdt/FtdtManager';


import { ActivitySampleAccessPolicy } from 'ftdt/ActivitySampleAccessPolicy';


import { ActivitySample } from 'ftdt/ActivitySample';

