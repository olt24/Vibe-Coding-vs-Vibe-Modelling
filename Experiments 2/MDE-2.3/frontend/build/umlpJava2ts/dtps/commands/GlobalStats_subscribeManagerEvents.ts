/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class GlobalStats_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.GlobalStats_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new GlobalStatsFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: GlobalStatsAccessPolicy = new GlobalStatsAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
GlobalStats_subscribeManagerEvents["__class"] = "dtps.commands.GlobalStats_subscribeManagerEvents";




import { GlobalStatsFilter } from 'dtps/commands/GlobalStatsFilter';


import { GlobalStatsAccessPolicy } from 'dtps/GlobalStatsAccessPolicy';

