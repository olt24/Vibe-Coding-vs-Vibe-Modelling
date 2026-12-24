/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class ConveyorBeltData_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.ConveyorBeltData_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new ConveyorBeltDataFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ConveyorBeltDataAccessPolicy = new ConveyorBeltDataAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
ConveyorBeltData_subscribeManagerEvents["__class"] = "ftdt.commands.ConveyorBeltData_subscribeManagerEvents";




import { ConveyorBeltDataFilter } from 'ftdt/commands/ConveyorBeltDataFilter';


import { ConveyorBeltDataAccessPolicy } from 'ftdt/ConveyorBeltDataAccessPolicy';

