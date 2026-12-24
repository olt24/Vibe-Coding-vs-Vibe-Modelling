/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class OptimizationRequest_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.OptimizationRequest_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new OptimizationRequestFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: OptimizationRequestAccessPolicy = new OptimizationRequestAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
OptimizationRequest_subscribeManagerEvents["__class"] = "ftdt.commands.OptimizationRequest_subscribeManagerEvents";




import { OptimizationRequestFilter } from 'ftdt/commands/OptimizationRequestFilter';


import { OptimizationRequestAccessPolicy } from 'ftdt/OptimizationRequestAccessPolicy';

