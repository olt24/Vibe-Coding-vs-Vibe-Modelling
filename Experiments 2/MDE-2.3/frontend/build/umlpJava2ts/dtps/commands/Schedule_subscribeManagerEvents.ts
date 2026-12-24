/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class Schedule_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.Schedule_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new ScheduleFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ScheduleAccessPolicy = new ScheduleAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
Schedule_subscribeManagerEvents["__class"] = "dtps.commands.Schedule_subscribeManagerEvents";




import { ScheduleFilter } from 'dtps/commands/ScheduleFilter';


import { ScheduleAccessPolicy } from 'dtps/ScheduleAccessPolicy';

