/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';

export class SimPackage_subscribeManagerEvents extends Command<void> {
    public constructor() {
        super("ftdt.commands.SimPackage_subscribeManagerEvents");
    }

    public async doAction(): Promise<StatusResult> {
        CommandManager.subscribeToType(this.getParticipantId(), new SimPackageFilter());
        return StatusResult.ok(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimPackageAccessPolicy = new SimPackageAccessPolicy();
        return ap.checkCreatePermission(this);
    }
}
SimPackage_subscribeManagerEvents["__class"] = "ftdt.commands.SimPackage_subscribeManagerEvents";




import { SimPackageFilter } from 'ftdt/commands/SimPackageFilter';


import { SimPackageAccessPolicy } from 'ftdt/SimPackageAccessPolicy';

