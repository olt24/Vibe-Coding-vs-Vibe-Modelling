/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimHighBay_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.SimHighBay_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimHighBayFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimHighBayAccessPolicy = new SimHighBayAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimHighBay_subscribeManagerEvents["__class"] = "dtps.commands.SimHighBay_subscribeManagerEvents";




import { SimHighBayFilter } from 'dtps/commands/SimHighBayFilter';


import { SimHighBayAccessPolicy } from 'dtps/SimHighBayAccessPolicy';

