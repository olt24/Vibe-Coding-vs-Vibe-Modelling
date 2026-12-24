/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class HighBayTwin_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.HighBayTwin_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new HighBayTwinFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: HighBayTwinAccessPolicy = new HighBayTwinAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
HighBayTwin_subscribeManagerEvents["__class"] = "ftdt.commands.HighBayTwin_subscribeManagerEvents";




import { HighBayTwinFilter } from 'ftdt/commands/HighBayTwinFilter';


import { HighBayTwinAccessPolicy } from 'ftdt/HighBayTwinAccessPolicy';

