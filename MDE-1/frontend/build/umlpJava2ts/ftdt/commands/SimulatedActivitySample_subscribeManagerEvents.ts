/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimulatedActivitySample_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.SimulatedActivitySample_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimulatedActivitySampleFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulatedActivitySampleAccessPolicy = new SimulatedActivitySampleAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimulatedActivitySample_subscribeManagerEvents["__class"] = "ftdt.commands.SimulatedActivitySample_subscribeManagerEvents";




import { SimulatedActivitySampleFilter } from 'ftdt/commands/SimulatedActivitySampleFilter';


import { SimulatedActivitySampleAccessPolicy } from 'ftdt/SimulatedActivitySampleAccessPolicy';

