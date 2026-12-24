/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class MonitoringSortingLine_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.MonitoringSortingLine_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new MonitoringSortingLineFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringSortingLineAccessPolicy = new MonitoringSortingLineAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
MonitoringSortingLine_subscribeManagerEvents["__class"] = "dtps.commands.MonitoringSortingLine_subscribeManagerEvents";




import { MonitoringSortingLineFilter } from 'dtps/commands/MonitoringSortingLineFilter';


import { MonitoringSortingLineAccessPolicy } from 'dtps/MonitoringSortingLineAccessPolicy';

