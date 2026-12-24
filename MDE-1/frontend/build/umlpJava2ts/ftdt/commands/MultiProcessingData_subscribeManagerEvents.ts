/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class MultiProcessingData_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.MultiProcessingData_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new MultiProcessingDataFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MultiProcessingDataAccessPolicy = new MultiProcessingDataAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
MultiProcessingData_subscribeManagerEvents["__class"] = "ftdt.commands.MultiProcessingData_subscribeManagerEvents";




import { MultiProcessingDataFilter } from 'ftdt/commands/MultiProcessingDataFilter';


import { MultiProcessingDataAccessPolicy } from 'ftdt/MultiProcessingDataAccessPolicy';

