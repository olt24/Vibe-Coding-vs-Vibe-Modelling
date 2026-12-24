/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimMultiProcessing_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.SimMultiProcessing_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimMultiProcessingFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMultiProcessingAccessPolicy = new SimMultiProcessingAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimMultiProcessing_subscribeManagerEvents["__class"] = "dtps.commands.SimMultiProcessing_subscribeManagerEvents";




import { SimMultiProcessingFilter } from 'dtps/commands/SimMultiProcessingFilter';


import { SimMultiProcessingAccessPolicy } from 'dtps/SimMultiProcessingAccessPolicy';

