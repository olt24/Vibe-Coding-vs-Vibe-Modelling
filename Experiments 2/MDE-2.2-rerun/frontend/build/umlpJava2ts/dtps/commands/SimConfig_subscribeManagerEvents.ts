/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimConfig_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.SimConfig_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimConfigFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimConfigAccessPolicy = new SimConfigAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimConfig_subscribeManagerEvents["__class"] = "dtps.commands.SimConfig_subscribeManagerEvents";




import { SimConfigFilter } from 'dtps/commands/SimConfigFilter';


import { SimConfigAccessPolicy } from 'dtps/SimConfigAccessPolicy';

