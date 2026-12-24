/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class OptimizationService_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.OptimizationService_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new OptimizationServiceFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: OptimizationServiceAccessPolicy = new OptimizationServiceAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
OptimizationService_subscribeManagerEvents["__class"] = "ftdt.commands.OptimizationService_subscribeManagerEvents";




import { OptimizationServiceFilter } from 'ftdt/commands/OptimizationServiceFilter';


import { OptimizationServiceAccessPolicy } from 'ftdt/OptimizationServiceAccessPolicy';

