/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class VacuumGripperTwin_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.VacuumGripperTwin_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new VacuumGripperTwinFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: VacuumGripperTwinAccessPolicy = new VacuumGripperTwinAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
VacuumGripperTwin_subscribeManagerEvents["__class"] = "ftdt.commands.VacuumGripperTwin_subscribeManagerEvents";




import { VacuumGripperTwinFilter } from 'ftdt/commands/VacuumGripperTwinFilter';


import { VacuumGripperTwinAccessPolicy } from 'ftdt/VacuumGripperTwinAccessPolicy';

