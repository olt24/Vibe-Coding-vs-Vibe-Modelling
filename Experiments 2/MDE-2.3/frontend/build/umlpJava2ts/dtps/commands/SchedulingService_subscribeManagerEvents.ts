/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SchedulingService_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.SchedulingService_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SchedulingServiceFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SchedulingServiceAccessPolicy = new SchedulingServiceAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SchedulingService_subscribeManagerEvents["__class"] = "dtps.commands.SchedulingService_subscribeManagerEvents";




import { SchedulingServiceFilter } from 'dtps/commands/SchedulingServiceFilter';


import { SchedulingServiceAccessPolicy } from 'dtps/SchedulingServiceAccessPolicy';

