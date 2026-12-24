/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimSortingLine_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.SimSortingLine_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimSortingLineFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimSortingLineAccessPolicy = new SimSortingLineAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimSortingLine_subscribeManagerEvents["__class"] = "dtps.commands.SimSortingLine_subscribeManagerEvents";




import { SimSortingLineFilter } from 'dtps/commands/SimSortingLineFilter';


import { SimSortingLineAccessPolicy } from 'dtps/SimSortingLineAccessPolicy';

