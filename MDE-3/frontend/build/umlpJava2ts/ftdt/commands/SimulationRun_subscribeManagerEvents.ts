/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimulationRun_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.SimulationRun_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimulationRunFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationRunAccessPolicy = new SimulationRunAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimulationRun_subscribeManagerEvents["__class"] = "ftdt.commands.SimulationRun_subscribeManagerEvents";




import { SimulationRunFilter } from 'ftdt/commands/SimulationRunFilter';


import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';

