/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SortingLineData_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.SortingLineData_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SortingLineDataFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SortingLineDataAccessPolicy = new SortingLineDataAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SortingLineData_subscribeManagerEvents["__class"] = "ftdt.commands.SortingLineData_subscribeManagerEvents";




import { SortingLineDataFilter } from 'ftdt/commands/SortingLineDataFilter';


import { SortingLineDataAccessPolicy } from 'ftdt/SortingLineDataAccessPolicy';

