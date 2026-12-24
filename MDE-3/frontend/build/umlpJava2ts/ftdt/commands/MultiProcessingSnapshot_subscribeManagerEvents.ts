/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.MultiProcessingSnapshot_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new MultiProcessingSnapshotFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MultiProcessingSnapshotAccessPolicy = new MultiProcessingSnapshotAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
MultiProcessingSnapshot_subscribeManagerEvents["__class"] = "ftdt.commands.MultiProcessingSnapshot_subscribeManagerEvents";




import { MultiProcessingSnapshotFilter } from 'ftdt/commands/MultiProcessingSnapshotFilter';


import { MultiProcessingSnapshotAccessPolicy } from 'ftdt/MultiProcessingSnapshotAccessPolicy';

