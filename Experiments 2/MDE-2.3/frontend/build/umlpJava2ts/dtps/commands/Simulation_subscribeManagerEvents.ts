/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class Simulation_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("dtps.commands.Simulation_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimulationFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationAccessPolicy = new SimulationAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
Simulation_subscribeManagerEvents["__class"] = "dtps.commands.Simulation_subscribeManagerEvents";




import { SimulationFilter } from 'dtps/commands/SimulationFilter';


import { SimulationAccessPolicy } from 'dtps/SimulationAccessPolicy';

