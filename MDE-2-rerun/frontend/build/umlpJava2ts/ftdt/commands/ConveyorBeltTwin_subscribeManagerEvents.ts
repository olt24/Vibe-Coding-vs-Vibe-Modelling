/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class ConveyorBeltTwin_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.ConveyorBeltTwin_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new ConveyorBeltTwinFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ConveyorBeltTwinAccessPolicy = new ConveyorBeltTwinAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
ConveyorBeltTwin_subscribeManagerEvents["__class"] = "ftdt.commands.ConveyorBeltTwin_subscribeManagerEvents";




import { ConveyorBeltTwinFilter } from 'ftdt/commands/ConveyorBeltTwinFilter';


import { ConveyorBeltTwinAccessPolicy } from 'ftdt/ConveyorBeltTwinAccessPolicy';

