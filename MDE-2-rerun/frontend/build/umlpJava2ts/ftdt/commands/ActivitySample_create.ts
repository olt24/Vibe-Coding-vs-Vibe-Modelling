/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { ValidationMessage } from '@umlp/commonj2ts';
import { ValidationStatus } from '@umlp/commonj2ts';

export class ActivitySample_create extends Command<void> {
    activitySample: ActivitySample;

    public constructor(activitySample: ActivitySample) {
        super("ftdt.commands.ActivitySample_create");
        if (this.activitySample === undefined) { this.activitySample = null; }
        this.activitySample = activitySample;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeActivitySample(this.activitySample, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ActivitySampleAccessPolicy = new ActivitySampleAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.activitySample.getGemId()];
    }

    public getActivitySample(): ActivitySample {
        return this.activitySample;
    }
}
ActivitySample_create["__class"] = "ftdt.commands.ActivitySample_create";




import { FtdtManager } from 'ftdt/FtdtManager';


import { ActivitySampleAccessPolicy } from 'ftdt/ActivitySampleAccessPolicy';


import { ActivitySample } from 'ftdt/ActivitySample';

