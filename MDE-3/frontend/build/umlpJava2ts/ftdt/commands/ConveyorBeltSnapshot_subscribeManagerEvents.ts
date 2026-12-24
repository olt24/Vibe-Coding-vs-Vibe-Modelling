/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class ConveyorBeltSnapshot_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.ConveyorBeltSnapshot_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new ConveyorBeltSnapshotFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: ConveyorBeltSnapshotAccessPolicy = new ConveyorBeltSnapshotAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
ConveyorBeltSnapshot_subscribeManagerEvents["__class"] = "ftdt.commands.ConveyorBeltSnapshot_subscribeManagerEvents";




import { ConveyorBeltSnapshotFilter } from 'ftdt/commands/ConveyorBeltSnapshotFilter';


import { ConveyorBeltSnapshotAccessPolicy } from 'ftdt/ConveyorBeltSnapshotAccessPolicy';

