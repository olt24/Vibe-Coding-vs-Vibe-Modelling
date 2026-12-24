/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class MultiProcessingTwin_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.MultiProcessingTwin_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new MultiProcessingTwinFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MultiProcessingTwinAccessPolicy = new MultiProcessingTwinAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
MultiProcessingTwin_subscribeManagerEvents["__class"] = "ftdt.commands.MultiProcessingTwin_subscribeManagerEvents";




import { MultiProcessingTwinFilter } from 'ftdt/commands/MultiProcessingTwinFilter';


import { MultiProcessingTwinAccessPolicy } from 'ftdt/MultiProcessingTwinAccessPolicy';

