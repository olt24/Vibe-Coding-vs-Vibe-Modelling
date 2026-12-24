/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimulatedSample_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.SimulatedSample_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimulatedSampleFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulatedSampleAccessPolicy = new SimulatedSampleAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimulatedSample_subscribeManagerEvents["__class"] = "ftdt.commands.SimulatedSample_subscribeManagerEvents";




import { SimulatedSampleFilter } from 'ftdt/commands/SimulatedSampleFilter';


import { SimulatedSampleAccessPolicy } from 'ftdt/SimulatedSampleAccessPolicy';

