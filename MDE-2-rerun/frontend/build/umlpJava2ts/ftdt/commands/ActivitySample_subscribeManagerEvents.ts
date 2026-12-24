/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class ActivitySample_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.ActivitySample_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new ActivitySampleFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ActivitySampleAccessPolicy = new ActivitySampleAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
ActivitySample_subscribeManagerEvents["__class"] = "ftdt.commands.ActivitySample_subscribeManagerEvents";




import { ActivitySampleFilter } from 'ftdt/commands/ActivitySampleFilter';


import { ActivitySampleAccessPolicy } from 'ftdt/ActivitySampleAccessPolicy';

