/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimulationService_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.SimulationService_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimulationServiceFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationServiceAccessPolicy = new SimulationServiceAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimulationService_subscribeManagerEvents["__class"] = "ftdt.commands.SimulationService_subscribeManagerEvents";




import { SimulationServiceFilter } from 'ftdt/commands/SimulationServiceFilter';


import { SimulationServiceAccessPolicy } from 'ftdt/SimulationServiceAccessPolicy';

