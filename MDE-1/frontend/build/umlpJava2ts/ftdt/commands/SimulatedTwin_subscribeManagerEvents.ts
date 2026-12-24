/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimulatedTwin_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.SimulatedTwin_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimulatedTwinFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulatedTwinAccessPolicy = new SimulatedTwinAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimulatedTwin_subscribeManagerEvents["__class"] = "ftdt.commands.SimulatedTwin_subscribeManagerEvents";




import { SimulatedTwinFilter } from 'ftdt/commands/SimulatedTwinFilter';


import { SimulatedTwinAccessPolicy } from 'ftdt/SimulatedTwinAccessPolicy';

