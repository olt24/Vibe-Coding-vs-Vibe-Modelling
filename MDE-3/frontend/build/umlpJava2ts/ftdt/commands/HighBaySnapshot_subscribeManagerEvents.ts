/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class HighBaySnapshot_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.HighBaySnapshot_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new HighBaySnapshotFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: HighBaySnapshotAccessPolicy = new HighBaySnapshotAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
HighBaySnapshot_subscribeManagerEvents["__class"] = "ftdt.commands.HighBaySnapshot_subscribeManagerEvents";




import { HighBaySnapshotFilter } from 'ftdt/commands/HighBaySnapshotFilter';


import { HighBaySnapshotAccessPolicy } from 'ftdt/HighBaySnapshotAccessPolicy';

