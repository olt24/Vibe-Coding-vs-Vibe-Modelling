/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { ValidationMessage } from '@umlp/commonj2ts';
import { ValidationStatus } from '@umlp/commonj2ts';

export class SimConveyorBelt_create extends Command<void> {
    simConveyorBelt: SimConveyorBelt;

    public constructor(simConveyorBelt: SimConveyorBelt) {
        super("dtps.commands.SimConveyorBelt_create");
        if (this.simConveyorBelt === undefined) { this.simConveyorBelt = null; }
        this.simConveyorBelt = simConveyorBelt;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeSimConveyorBelt(this.simConveyorBelt, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimConveyorBeltAccessPolicy = new SimConveyorBeltAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simConveyorBelt.getGemId()];
    }

    public getSimConveyorBelt(): SimConveyorBelt {
        return this.simConveyorBelt;
    }
}
SimConveyorBelt_create["__class"] = "dtps.commands.SimConveyorBelt_create";




import { SimConveyorBeltAccessPolicy } from 'dtps/SimConveyorBeltAccessPolicy';


import { SimConveyorBelt } from 'dtps/SimConveyorBelt';


import { DtpsManager } from 'dtps/DtpsManager';

