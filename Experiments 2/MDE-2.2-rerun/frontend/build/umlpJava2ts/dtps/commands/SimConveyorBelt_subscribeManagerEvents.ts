/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimConveyorBelt_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.SimConveyorBelt_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimConveyorBeltFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimConveyorBeltAccessPolicy = new SimConveyorBeltAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimConveyorBelt_subscribeManagerEvents["__class"] = "dtps.commands.SimConveyorBelt_subscribeManagerEvents";




import { SimConveyorBeltFilter } from 'dtps/commands/SimConveyorBeltFilter';


import { SimConveyorBeltAccessPolicy } from 'dtps/SimConveyorBeltAccessPolicy';

