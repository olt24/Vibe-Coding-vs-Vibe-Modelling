/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimulationParameters_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.SimulationParameters_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimulationParametersFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationParametersAccessPolicy = new SimulationParametersAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimulationParameters_subscribeManagerEvents["__class"] = "ftdt.commands.SimulationParameters_subscribeManagerEvents";




import { SimulationParametersFilter } from 'ftdt/commands/SimulationParametersFilter';


import { SimulationParametersAccessPolicy } from 'ftdt/SimulationParametersAccessPolicy';

